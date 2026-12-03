import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const tasksHandler = new Hono()
  .post(
    '/tasks',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['review', 'complete'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('review')))
            .annotate({
              description:
                'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected\n* `complete` defines a general task which can be completed',
              jsonSchemaExamples: ['review'],
            }),
          completion_rule: Schema.Literals(['all_assignees', 'any_assignee'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all_assignees')))
            .annotate({
              description:
                'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
              jsonSchemaExamples: ['all_assignees'],
            }),
          due_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Defines when the task is due. Defaults to `null` if not\nprovided.',
              jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          item: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the file',
              jsonSchemaExamples: ['11446498'],
            }),
            type: Schema.Literal('file').annotate({
              description: '`file`',
              jsonSchemaExamples: ['file'],
            }),
          }).annotate({ description: 'The file to attach the task to.' }),
          message: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'An optional message to include with the task.',
            jsonSchemaExamples: ['Please review'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:task_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:task_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Literals(['review', 'complete']).annotate({
              description:
                'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected\n* `complete` defines a general task which can be completed',
              jsonSchemaExamples: ['review'],
            }),
          ),
          completion_rule: Schema.optionalKey(
            Schema.Literals(['all_assignees', 'any_assignee']).annotate({
              description:
                'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
              jsonSchemaExamples: ['all_assignees'],
            }),
          ),
          due_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'When the task is due at.',
              jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The message included with the task.',
              jsonSchemaExamples: ['Please review'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:task_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:task_id/assignments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
