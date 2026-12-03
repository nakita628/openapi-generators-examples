import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('Name of the file'),
                    v.metadata({ examples: ['README.md'] }),
                  ),
                  ipfs_hash: v.pipe(
                    v.string(),
                    v.description('IPFS hash of the file'),
                    v.metadata({ examples: ['QmZbHqiCxKEVX7QfijzJTkZiSi3WEVTcvANgNAWzDYgZDr'] }),
                  ),
                  size: v.pipe(
                    v.string(),
                    v.description('IPFS node size in Bytes'),
                    v.metadata({ examples: ['125297'] }),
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
    validator('form', v.partial(v.object({ file: v.file() }))),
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
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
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
      'param',
      v.object({ IPFS_path: v.pipe(v.string(), v.description('Path to the IPFS object')) }),
    ),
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
                v.object({
                  ipfs_hash: v.pipe(
                    v.string(),
                    v.description('IPFS hash of the pinned object'),
                    v.metadata({ examples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'] }),
                  ),
                  state: v.pipe(
                    v.picklist(['queued', 'pinned', 'unpinned', 'failed', 'gc']),
                    v.description('State of the pin action'),
                    v.metadata({ examples: ['queued'] }),
                  ),
                  filecoin: v.pipe(
                    v.boolean(),
                    v.description('Whether filecoin was used to pin the resource.'),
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
    validator(
      'param',
      v.object({ IPFS_path: v.pipe(v.string(), v.description('Path to the IPFS object')) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          filecoin: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
                v.array(
                  v.object({
                    time_created: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Creation time of the IPFS object on our backends'),
                      v.metadata({ examples: [1615551024] }),
                    ),
                    time_pinned: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Pin time of the IPFS object on our backends'),
                      v.metadata({ examples: [1615551024] }),
                    ),
                    ipfs_hash: v.pipe(
                      v.string(),
                      v.description('IPFS hash of the pinned object'),
                      v.metadata({ examples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'] }),
                    ),
                    size: v.pipe(
                      v.string(),
                      v.description('Size of the object in Bytes'),
                      v.metadata({ examples: ['1615551024'] }),
                    ),
                    state: v.pipe(
                      v.picklist(['queued', 'pinned', 'unpinned', 'failed', 'gc']),
                      v.description(
                        'State of the pinned object, which is `queued` when we are retriving object. If this\nis successful the state is changed to `pinned` or `failed` if not. The state `gc` means the\npinned item has been garbage collected due to account being over storage quota or after it has\nbeen moved to `unpinned` state by removing the object pin.\n',
                      ),
                      v.metadata({ examples: ['pinned'] }),
                    ),
                    filecoin: v.pipe(
                      v.boolean(),
                      v.description('Whether filecoin was used to pin the resource.'),
                    ),
                  }),
                ),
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
      v.object({
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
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
                v.object({
                  time_created: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Time of the creation of the IPFS object on our backends'),
                    v.metadata({ examples: [1615551024] }),
                  ),
                  time_pinned: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Time of the pin of the IPFS object on our backends'),
                    v.metadata({ examples: [1615551024] }),
                  ),
                  ipfs_hash: v.pipe(
                    v.string(),
                    v.description('IPFS hash of the pinned object'),
                    v.metadata({ examples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'] }),
                  ),
                  size: v.pipe(
                    v.string(),
                    v.description('Size of the object in Bytes'),
                    v.metadata({ examples: ['1615551024'] }),
                  ),
                  state: v.pipe(
                    v.picklist(['queued', 'pinned', 'unpinned', 'failed', 'gc']),
                    v.description(
                      'State of the pinned object. We define 5 states: `queued`, `pinned`, `unpinned`, `failed`, `gc`.\nWhen the object is pending retrieval (i.e. after `/ipfs/pin/add/{IPFS_path}`), the state is `queued`.\nIf the object is already successfully retrieved, state is changed to `pinned` or `failed` otherwise.\nWhen object is unpinned (i.e. after `/ipfs/pin/remove/{IPFS_path}`) it is marked for garbage collection.\nState `gc` means that a previously `unpinned` item has been garbage collected due to account being over storage quota.\n',
                    ),
                    v.metadata({ examples: ['pinned'] }),
                  ),
                  filecoin: v.pipe(
                    v.boolean(),
                    v.description('Whether filecoin was used to pin the resource.'),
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
    validator(
      'param',
      v.object({ IPFS_path: v.pipe(v.string(), v.description('The path to the IPFS object')) }),
    ),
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
                v.object({
                  ipfs_hash: v.pipe(
                    v.string(),
                    v.description('IPFS hash of the pinned object'),
                    v.metadata({ examples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'] }),
                  ),
                  state: v.pipe(
                    v.picklist(['queued', 'pinned', 'unpinned', 'failed', 'gc']),
                    v.description('State of the pin action'),
                    v.metadata({ examples: ['unpinned'] }),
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
    validator(
      'param',
      v.object({ IPFS_path: v.pipe(v.string(), v.description('The path to the IPFS object')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
