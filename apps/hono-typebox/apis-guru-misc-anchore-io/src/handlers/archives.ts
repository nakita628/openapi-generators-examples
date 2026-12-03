import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AnalysisArchiveTransitionRuleSchema, ImageAnalysisReferencesSchema } from '../components'

export const archivesHandler = new Hono()
  .get('/archives', (c) => { throw new Error('Not implemented') })
  .get('/archives/images', (c) => { throw new Error('Not implemented') })
  .post('/archives/images', tbValidator('json', ImageAnalysisReferencesSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/archives/images/:imageDigest',
    tbValidator('param', Type.Object({ imageDigest: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/images/:imageDigest',
    tbValidator('param', Type.Object({ imageDigest: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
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
    '/archives/rules',
    tbValidator(
      'query',
      Type.Object({
        system_global: Type.Optional(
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
  .post('/archives/rules', tbValidator('json', AnalysisArchiveTransitionRuleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/archives/rules/:ruleId',
    tbValidator('param', Type.Object({ ruleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/rules/:ruleId',
    tbValidator('param', Type.Object({ ruleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
