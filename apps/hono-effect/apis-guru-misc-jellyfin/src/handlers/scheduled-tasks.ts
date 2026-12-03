import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { TaskTriggerInfoSchema } from '../components'

export const scheduledTasksHandler = new Hono()
  .get(
    '/ScheduledTasks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isHidden: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ description: 'Optional filter tasks that are hidden, or not.' }),
          ),
          isEnabled: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ description: 'Optional filter tasks that are enabled, or not.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ScheduledTasks/Running/:taskId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskId: Schema.String.annotate({ description: 'Task Id.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ScheduledTasks/Running/:taskId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskId: Schema.String.annotate({ description: 'Task Id.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ScheduledTasks/:taskId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskId: Schema.String.annotate({ description: 'Task Id.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ScheduledTasks/:taskId/Triggers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskId: Schema.String.annotate({ description: 'Task Id.' }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(TaskTriggerInfoSchema).annotate({ description: 'Triggers.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
