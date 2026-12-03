import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const pipelineHandler = new Hono()
  .get(
    '/pipeline',
    tbValidator(
      'query',
      Type.Object({
        'org-slug': Type.Optional(Type.String()),
        'page-token': Type.Optional(Type.String()),
        mine: Type.Optional(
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
  .post(
    '/pipeline/continue',
    tbValidator(
      'json',
      Type.Object({
        'continuation-key': Type.String({ description: 'A pipeline continuation key.' }),
        configuration: Type.String({ description: 'A configuration string for the pipeline.' }),
        parameters: Type.Optional(
          Type.Record(Type.String(), Type.Union([Type.Integer(), Type.String(), Type.Boolean()]), {
            description:
              'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
            examples: [{ deploy_prod: true }],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id',
    tbValidator('param', Type.Object({ 'pipeline-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id/config',
    tbValidator('param', Type.Object({ 'pipeline-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id/workflow',
    tbValidator('param', Type.Object({ 'pipeline-id': Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ 'page-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline_id/values',
    tbValidator('param', Type.Object({ pipeline_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
