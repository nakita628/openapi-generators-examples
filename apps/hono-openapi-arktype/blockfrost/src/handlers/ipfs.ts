import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  _400Response,
  _403Response,
  _404Response,
  _418Response,
  _429Response,
  _500Response,
  _4252Response,
} from '../components'

export const ipfsHandler = new Hono()
  .post(
    '/ipfs/add',
    describeRoute({
      tags: ['IPFS » Add'],
      summary: 'Add a file to IPFS',
      operationId: 'ipfs_add',
      description:
        'You need to `/ipfs/pin/add` an object to avoid it being garbage collected. This usage\nis being counted in your user account quota.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      responses: {
        '200': {
          description: 'Returns information about added IPFS object',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  name: type('string').describe('Name of the file'),
                  ipfs_hash: type('string').describe('IPFS hash of the file'),
                  size: type('string').describe('IPFS node size in Bytes'),
                }),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipfs/gateway/:IPFS_path',
    describeRoute({
      tags: ['IPFS » Gateway'],
      summary: 'Relay to an IPFS gateway',
      description:
        'Retrieve an object from the IPFS gateway (useful if you do not want to rely on a public gateway, such as `ipfs.blockfrost.dev`).\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      responses: {
        '200': {
          description: 'Returns the object content',
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ IPFS_path: type('string').describe('Path to the IPFS object') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipfs/pin/add/:IPFS_path',
    describeRoute({
      tags: ['IPFS » Pins'],
      summary: 'Pin an object',
      description:
        "Pinning is necessary to avoid regular garbage collection (deletion) of IPFS objects. Non-pinned objects are regularly being removed without prior notice. Pinned objects are counted in your user storage quota.\n\n**Note:** If the object was pinned to Filecoin (using `filecoin=true`), it cannot be removed or unpinned due to Filecoin's immutable and persistent storage guarantees. Please ensure careful consideration when pinning objects to Filecoin, as the action is irreversible.\n",
      responses: {
        '200': {
          description: 'Returns pinned object',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ipfs_hash: type('string').describe('IPFS hash of the pinned object'),
                  state: type("'queued' | 'pinned' | 'unpinned' | 'failed' | 'gc'").describe(
                    'State of the pin action',
                  ),
                  filecoin: type('boolean').describe(
                    'Whether filecoin was used to pin the resource.',
                  ),
                }),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '425': _4252Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ IPFS_path: type('string').describe('Path to the IPFS object') })),
    validator(
      'query',
      type({
        'filecoin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipfs/pin/list',
    describeRoute({
      tags: ['IPFS » Pins'],
      summary: 'List pinned objects',
      description:
        'List objects pinned to local storage\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      responses: {
        '200': {
          description: 'Returns pinned objects',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    time_created: type('number.integer').describe(
                      'Creation time of the IPFS object on our backends',
                    ),
                    time_pinned: type('number.integer').describe(
                      'Pin time of the IPFS object on our backends',
                    ),
                    ipfs_hash: type('string').describe('IPFS hash of the pinned object'),
                    size: type('string').describe('Size of the object in Bytes'),
                    state: type("'queued' | 'pinned' | 'unpinned' | 'failed' | 'gc'").describe(
                      'State of the pinned object, which is `queued` when we are retriving object. If this\nis successful the state is changed to `pinned` or `failed` if not. The state `gc` means the\npinned item has been garbage collected due to account being over storage quota or after it has\nbeen moved to `unpinned` state by removing the object pin.\n',
                    ),
                    filecoin: type('boolean').describe(
                      'Whether filecoin was used to pin the resource.',
                    ),
                  }),
                ).array(),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 21474836'),
        'order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipfs/pin/list/:IPFS_path',
    describeRoute({
      tags: ['IPFS » Pins'],
      summary: 'Get details about pinned object',
      description:
        'Get information about locally pinned IPFS object\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      responses: {
        '200': {
          description: 'Returns the pins pinned',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  time_created: type('number.integer').describe(
                    'Time of the creation of the IPFS object on our backends',
                  ),
                  time_pinned: type('number.integer').describe(
                    'Time of the pin of the IPFS object on our backends',
                  ),
                  ipfs_hash: type('string').describe('IPFS hash of the pinned object'),
                  size: type('string').describe('Size of the object in Bytes'),
                  state: type("'queued' | 'pinned' | 'unpinned' | 'failed' | 'gc'").describe(
                    'State of the pinned object. We define 5 states: `queued`, `pinned`, `unpinned`, `failed`, `gc`.\nWhen the object is pending retrieval (i.e. after `/ipfs/pin/add/{IPFS_path}`), the state is `queued`.\nIf the object is already successfully retrieved, state is changed to `pinned` or `failed` otherwise.\nWhen object is unpinned (i.e. after `/ipfs/pin/remove/{IPFS_path}`) it is marked for garbage collection.\nState `gc` means that a previously `unpinned` item has been garbage collected due to account being over storage quota.\n',
                  ),
                  filecoin: type('boolean').describe(
                    'Whether filecoin was used to pin the resource.',
                  ),
                }),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ IPFS_path: type('string').describe('The path to the IPFS object') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipfs/pin/remove/:IPFS_path',
    describeRoute({
      tags: ['IPFS » Pins'],
      summary: 'Remove a IPFS pin',
      description:
        'Remove pinned objects from local storage\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n\n**Note:** If the object was pinned to Filecoin (using `filecoin=true`), it cannot be removed or unpinned due to Filecoin\'s immutable and persistent storage guarantees. Please ensure careful consideration when pinning objects to Filecoin, as the action is irreversible.\n',
      responses: {
        '200': {
          description: 'Returns the pins removed',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ipfs_hash: type('string').describe('IPFS hash of the pinned object'),
                  state: type("'queued' | 'pinned' | 'unpinned' | 'failed' | 'gc'").describe(
                    'State of the pin action',
                  ),
                }),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ IPFS_path: type('string').describe('The path to the IPFS object') })),
    (c) => { throw new Error('Not implemented') },
  )
