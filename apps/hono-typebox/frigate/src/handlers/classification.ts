import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { GenerateObjectExamplesBodySchema, GenerateStateExamplesBodySchema } from '../components'

export const classificationHandler = new Hono()
  .get(
    '/classification/:name/dataset',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classification/attributes',
    tbValidator(
      'query',
      Type.Object({
        object_type: Type.Optional(Type.String()),
        group_by_model: Type.Optional(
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
  .get(
    '/classification/:name/train',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/train',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/delete',
    tbValidator('param', Type.Object({ name: Type.String(), category: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/reclassify',
    tbValidator('param', Type.Object({ name: Type.String(), category: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classification/:name/dataset/:old_category/rename',
    tbValidator('param', Type.Object({ name: Type.String(), old_category: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/categorize',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/create',
    tbValidator('param', Type.Object({ name: Type.String(), category: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/train/delete',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/generate_examples/state',
    tbValidator('json', GenerateStateExamplesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/generate_examples/object',
    tbValidator('json', GenerateObjectExamplesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classification/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
