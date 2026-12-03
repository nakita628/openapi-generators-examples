import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const sessionsHandler = new Hono()
  .get(
    '/sessions/:session_id',
    tbValidator('param', Type.Object({ session_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        include_relationships: Type.Optional(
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
  .delete(
    '/sessions/:session_id',
    tbValidator('param', Type.Object({ session_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id/views',
    tbValidator('param', Type.Object({ session_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/views',
    tbValidator('param', Type.Object({ session_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          activeMSecs: Type.Optional(Type.Integer()),
          additional: Type.Optional(Type.String()),
          endTime: Type.String({ format: 'date-time' }),
          pageNumber: Type.Integer(),
          startTime: Type.String({ format: 'date-time' }),
        },
        { description: 'A page view required a page number from the story outline to be created' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
