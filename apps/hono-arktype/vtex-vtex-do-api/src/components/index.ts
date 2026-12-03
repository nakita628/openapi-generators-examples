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
