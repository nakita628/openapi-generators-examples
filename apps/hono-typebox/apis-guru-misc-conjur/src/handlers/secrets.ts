import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AccountNameSchema, KindSchema, ResourceIDSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    tbValidator(
      'query',
      Type.Object({
        variable_ids: Type.String({
          description:
            'Comma-delimited, URL-encoded resource identifiers.\n\n##### Resources IDs encoding:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
          examples: ['myorg:variable:secret1,myorg:variable:secret1'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
        'accept-encoding': Type.Optional(Type.Literal('base64')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:account/:kind/:identifier',
    tbValidator(
      'param',
      Type.Object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets/:account/:kind/:identifier',
    tbValidator(
      'param',
      Type.Object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    tbValidator('query', Type.Object({ expirations: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
