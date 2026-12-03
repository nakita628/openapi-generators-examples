import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddCommentRequestSchema = type({ text: 'string' }).configure({
  ref: 'AddCommentRequest',
})

export type AddCommentRequest = typeof AddCommentRequestSchema.infer

export const AssigneeSchema = type({
  email: 'string',
  id: 'string | null',
  name: 'string | null',
}).configure({ ref: 'Assignee' })

export type Assignee = typeof AssigneeSchema.infer

export const EditTaskRequestSchema = type({ status: 'string' }).configure({
  ref: 'EditTaskRequest',
})

export type EditTaskRequest = typeof EditTaskRequestSchema.infer

export const FollowerSchema = type({
  email: 'string',
  id: 'string | null',
  name: 'string | null',
}).configure({ ref: 'Follower' })

export type Follower = typeof FollowerSchema.infer

export const NewNoteRequestSchema = type({
  description: 'string',
  domain: 'string',
  target: type({ 'id?': 'string', 'type?': 'string', 'url?': 'string' }).describe('Target.'),
}).configure({ ref: 'NewNoteRequest' })

export type NewNoteRequest = typeof NewNoteRequestSchema.infer

export const TargetSchema = type({ id: 'string', type: 'string', url: 'string' }).configure({
  ref: 'Target',
})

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
}).configure({ ref: 'NewTaskRequest' })

export type NewTaskRequest = typeof NewTaskRequestSchema.infer

export const ReasonParamsSchema = resolver(type('string'))

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
