import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { BundlePayloadSchema, DecisionSettingsSchema } from '../components'

export const ownerHandler = new Hono()
  .get(
    '/owner/:ownerID/context/:context/decision',
    tbValidator('param', Type.Object({ ownerID: Type.String(), context: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String()),
        after: Type.Optional(Type.String({ format: 'date-time' })),
        before: Type.Optional(Type.String({ format: 'date-time' })),
        branch: Type.Optional(Type.String()),
        project_id: Type.Optional(Type.String()),
        build_number: Type.Optional(Type.String()),
        offset: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/owner/:ownerID/context/:context/decision',
    tbValidator('param', Type.Object({ ownerID: Type.String(), context: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ input: Type.String(), metadata: Type.Optional(Type.Object({})) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/decision/settings',
    tbValidator('param', Type.Object({ ownerID: Type.String(), context: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/owner/:ownerID/context/:context/decision/settings',
    tbValidator('param', Type.Object({ ownerID: Type.String(), context: Type.String() })),
    tbValidator('json', DecisionSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/decision/:decisionID',
    tbValidator(
      'param',
      Type.Object({ ownerID: Type.String(), context: Type.String(), decisionID: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/decision/:decisionID/policy-bundle',
    tbValidator(
      'param',
      Type.Object({ ownerID: Type.String(), context: Type.String(), decisionID: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/policy-bundle',
    tbValidator('param', Type.Object({ ownerID: Type.String(), context: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/owner/:ownerID/context/:context/policy-bundle',
    tbValidator('param', Type.Object({ ownerID: Type.String(), context: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        dry: Type.Optional(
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
    tbValidator('json', BundlePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/policy-bundle/:policyName',
    tbValidator(
      'param',
      Type.Object({ ownerID: Type.String(), context: Type.String(), policyName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
