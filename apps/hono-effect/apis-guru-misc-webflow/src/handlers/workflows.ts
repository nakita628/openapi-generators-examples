import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  EmptySchema,
  PatchWorkflowExecutionIdSchema,
  PatchWorkflowIdSchema,
  PostWorkflowExecutionsSchema,
  PostWorkflowsSchema,
} from '../components'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostWorkflowsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/workflows', sValidator('json', Schema.toStandardSchemaV1(EmptySchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/workflows/:workflowId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflowId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/workflows/:workflowId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchWorkflowIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId/executions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromStartTime: Schema.optionalKey(Schema.String),
          toStartTime: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/:workflowId/executions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostWorkflowExecutionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/workflows/:workflowId/executions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId/executions/:executionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ executionId: Schema.String, workflowId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflowId/executions/:executionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ executionId: Schema.String, workflowId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/workflows/:workflowId/executions/:executionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ executionId: Schema.String, workflowId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId/executions/:executionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ executionId: Schema.String, workflowId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchWorkflowExecutionIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
