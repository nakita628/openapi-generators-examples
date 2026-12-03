import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PipelineStagePatchInputSchema,
  PipelinePatchInputSchema,
  PipelineStageInputSchema,
  PipelineInputSchema,
  PipelineReplaceInputSchema,
  PipelineStageReplaceInputSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/pipelines/2026-09/:objectType',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines/2026-09/:objectType',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('json', PipelineInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        validateDealStageUsagesBeforeDelete: Type.Optional(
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
        validateReferencesBeforeDelete: Type.Optional(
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
    tbValidator('json', PipelineReplaceInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        validateDealStageUsagesBeforeDelete: Type.Optional(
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
        validateReferencesBeforeDelete: Type.Optional(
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
  .patch(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        validateDealStageUsagesBeforeDelete: Type.Optional(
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
        validateReferencesBeforeDelete: Type.Optional(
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
    tbValidator('json', PipelinePatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/audit',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PipelineStageInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
        stageId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
        stageId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PipelineStageReplaceInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
        stageId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        pipelineId: Type.String({ examples: [null] }),
        stageId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PipelineStagePatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId/audit',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        pipelineId: Type.String({ pattern: '.+', examples: [null] }),
        stageId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
