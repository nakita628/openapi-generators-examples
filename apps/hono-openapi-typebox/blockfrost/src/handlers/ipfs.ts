import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  _400Response,
  _403Response,
  _404Response,
  _418Response,
  _429Response,
  _500Response,
  _4252Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    name: Type.String({ description: 'Name of the file', examples: ['README.md'] }),
                    ipfs_hash: Type.String({
                      description: 'IPFS hash of the file',
                      examples: ['QmZbHqiCxKEVX7QfijzJTkZiSi3WEVTcvANgNAWzDYgZDr'],
                    }),
                    size: Type.String({
                      description: 'IPFS node size in Bytes',
                      examples: ['125297'],
                    }),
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
    validator('form', toStandardSchemaV1(Type.Object({ file: Type.Optional(Type.String()) }))),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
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
      toStandardSchemaV1(
        Type.Object({ IPFS_path: Type.String({ description: 'Path to the IPFS object' }) }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ipfs_hash: Type.String({
                      description: 'IPFS hash of the pinned object',
                      examples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'],
                    }),
                    state: Type.Union(
                      [
                        Type.Literal('queued'),
                        Type.Literal('pinned'),
                        Type.Literal('unpinned'),
                        Type.Literal('failed'),
                        Type.Literal('gc'),
                      ],
                      { description: 'State of the pin action', examples: ['queued'] },
                    ),
                    filecoin: Type.Boolean({
                      description: 'Whether filecoin was used to pin the resource.',
                    }),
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
        '425': _4252Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ IPFS_path: Type.String({ description: 'Path to the IPFS object' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filecoin: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      time_created: Type.Integer({
                        description: 'Creation time of the IPFS object on our backends',
                        examples: [1615551024],
                      }),
                      time_pinned: Type.Integer({
                        description: 'Pin time of the IPFS object on our backends',
                        examples: [1615551024],
                      }),
                      ipfs_hash: Type.String({
                        description: 'IPFS hash of the pinned object',
                        examples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'],
                      }),
                      size: Type.String({
                        description: 'Size of the object in Bytes',
                        examples: ['1615551024'],
                      }),
                      state: Type.Union(
                        [
                          Type.Literal('queued'),
                          Type.Literal('pinned'),
                          Type.Literal('unpinned'),
                          Type.Literal('failed'),
                          Type.Literal('gc'),
                        ],
                        {
                          description:
                            'State of the pinned object, which is `queued` when we are retriving object. If this\nis successful the state is changed to `pinned` or `failed` if not. The state `gc` means the\npinned item has been garbage collected due to account being over storage quota or after it has\nbeen moved to `unpinned` state by removing the object pin.\n',
                          examples: ['pinned'],
                        },
                      ),
                      filecoin: Type.Boolean({
                        description: 'Whether filecoin was used to pin the resource.',
                      }),
                    }),
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 21474836,
                () => 'must be <= 21474836',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    time_created: Type.Integer({
                      description: 'Time of the creation of the IPFS object on our backends',
                      examples: [1615551024],
                    }),
                    time_pinned: Type.Integer({
                      description: 'Time of the pin of the IPFS object on our backends',
                      examples: [1615551024],
                    }),
                    ipfs_hash: Type.String({
                      description: 'IPFS hash of the pinned object',
                      examples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'],
                    }),
                    size: Type.String({
                      description: 'Size of the object in Bytes',
                      examples: ['1615551024'],
                    }),
                    state: Type.Union(
                      [
                        Type.Literal('queued'),
                        Type.Literal('pinned'),
                        Type.Literal('unpinned'),
                        Type.Literal('failed'),
                        Type.Literal('gc'),
                      ],
                      {
                        description:
                          'State of the pinned object. We define 5 states: `queued`, `pinned`, `unpinned`, `failed`, `gc`.\nWhen the object is pending retrieval (i.e. after `/ipfs/pin/add/{IPFS_path}`), the state is `queued`.\nIf the object is already successfully retrieved, state is changed to `pinned` or `failed` otherwise.\nWhen object is unpinned (i.e. after `/ipfs/pin/remove/{IPFS_path}`) it is marked for garbage collection.\nState `gc` means that a previously `unpinned` item has been garbage collected due to account being over storage quota.\n',
                        examples: ['pinned'],
                      },
                    ),
                    filecoin: Type.Boolean({
                      description: 'Whether filecoin was used to pin the resource.',
                    }),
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
      'param',
      toStandardSchemaV1(
        Type.Object({ IPFS_path: Type.String({ description: 'The path to the IPFS object' }) }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ipfs_hash: Type.String({
                      description: 'IPFS hash of the pinned object',
                      examples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'],
                    }),
                    state: Type.Union(
                      [
                        Type.Literal('queued'),
                        Type.Literal('pinned'),
                        Type.Literal('unpinned'),
                        Type.Literal('failed'),
                        Type.Literal('gc'),
                      ],
                      { description: 'State of the pin action', examples: ['unpinned'] },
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
      'param',
      toStandardSchemaV1(
        Type.Object({ IPFS_path: Type.String({ description: 'The path to the IPFS object' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
