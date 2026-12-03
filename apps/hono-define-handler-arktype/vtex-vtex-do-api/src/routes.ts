import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddCommentRequestSchema = type({ text: 'string' })

export type AddCommentRequest = typeof AddCommentRequestSchema.infer

export const AssigneeSchema = type({ email: 'string', id: 'string | null', name: 'string | null' })

export type Assignee = typeof AssigneeSchema.infer

export const EditTaskRequestSchema = type({ status: 'string' })

export type EditTaskRequest = typeof EditTaskRequestSchema.infer

export const FollowerSchema = type({ email: 'string', id: 'string | null', name: 'string | null' })

export type Follower = typeof FollowerSchema.infer

export const NewNoteRequestSchema = type({
  description: 'string',
  domain: 'string',
  target: type({ 'id?': 'string', 'type?': 'string', 'url?': 'string' }).describe('Target.'),
})

export type NewNoteRequest = typeof NewNoteRequestSchema.infer

export const TargetSchema = type({ id: 'string', type: 'string', url: 'string' })

export type Target = typeof TargetSchema.infer

export const NewTaskRequestSchema = type({
  assignee: AssigneeSchema,
  context: 'string',
  description: 'string',
  domain: 'string',
  dueDate: 'string',
  followers: type(FollowerSchema).array().describe(''),
  name: 'string',
  parentTaskId: 'string | null',
  priority: 'string',
  surrogateKey: 'string',
  target: type(TargetSchema).array().describe(''),
})

export type NewTaskRequest = typeof NewTaskRequestSchema.infer

export const ReasonParamsSchema = type('string')

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getNotesHandler = defineHandler({
  query: {
    '~standard': type({
      'target.id': type('string').describe('ID of the order.'),
      'perPage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of notes per page. Maximum: 30.'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of the page to be retrieved.'),
      'reason?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postNotesHandler = defineHandler({
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: {
    '~standard': type({
      description: type('string').describe('Note description. Maximum number of characters: 2000.'),
      domain: type('string').describe('Note domain.'),
      target: type({
        'id?': type('string').describe('Target ID.'),
        'type?': type('string').describe('Target type.'),
        'url?': type('string').describe('Target URL.'),
      }).describe('Target.'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getNotesNoteIdHandler = defineHandler({
  param: { '~standard': type({ noteId: type('string').describe("Note's ID.") })['~standard'] },
  query: { '~standard': type({ 'reason?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'assignee.email?': 'string',
      'target.id?': 'string',
      'context?': 'string',
      'page?': 'string',
      'perPage?': 'string',
      'status?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postTasksHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': NewTaskRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ taskId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ taskId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': EditTaskRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postTasksTaskIdCommentsHandler = defineHandler({
  param: { '~standard': type({ taskId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': AddCommentRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})
