import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const ipfsHandler = new Hono()
  .post(
    '/ipfs/add',
    tbValidator('form', Type.Object({ file: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipfs/gateway/:IPFS_path',
    tbValidator(
      'param',
      Type.Object({ IPFS_path: Type.String({ description: 'Path to the IPFS object' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipfs/pin/add/:IPFS_path',
    tbValidator(
      'param',
      Type.Object({ IPFS_path: Type.String({ description: 'Path to the IPFS object' }) }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipfs/pin/list',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipfs/pin/list/:IPFS_path',
    tbValidator(
      'param',
      Type.Object({ IPFS_path: Type.String({ description: 'The path to the IPFS object' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipfs/pin/remove/:IPFS_path',
    tbValidator(
      'param',
      Type.Object({ IPFS_path: Type.String({ description: 'The path to the IPFS object' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
