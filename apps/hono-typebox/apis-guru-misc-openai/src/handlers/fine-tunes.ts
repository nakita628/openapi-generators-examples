import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateFineTuneRequestSchema } from '../components'

export const fineTunesHandler = new Hono()
  .get('/fine-tunes', (c) => { throw new Error('Not implemented') })
  .post('/fine-tunes', tbValidator('json', CreateFineTuneRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fine-tunes/:fine_tune_id',
    tbValidator(
      'param',
      Type.Object({ fine_tune_id: Type.String({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fine-tunes/:fine_tune_id/cancel',
    tbValidator(
      'param',
      Type.Object({ fine_tune_id: Type.String({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fine-tunes/:fine_tune_id/events',
    tbValidator(
      'param',
      Type.Object({ fine_tune_id: Type.String({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        stream: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
