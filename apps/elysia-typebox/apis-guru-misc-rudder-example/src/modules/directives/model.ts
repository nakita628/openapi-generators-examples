import { t, type UnwrapSchema } from 'elysia'
import { DirectiveSchema } from '../../components/schemas'

export const DirectivesModel = {
  listDirectivesResponse200: t.Object({
    action: t.Literal('listDirectives', { description: 'The id of the action' }),
    data: t.Object({ directives: t.Array(DirectiveSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  createDirectiveResponse200: t.Object({
    action: t.Literal('createDirective', { description: 'The id of the action' }),
    data: t.Object({ directives: t.Array(DirectiveSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  directiveDetailsParams: t.Object({
    directiveId: t.String({ format: 'uuid', example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  directiveDetailsResponse200: t.Object({
    action: t.Literal('directiveDetails', { description: 'The id of the action' }),
    data: t.Object({ directives: t.Array(DirectiveSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  updateDirectiveParams: t.Object({
    directiveId: t.String({ format: 'uuid', example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  updateDirectiveResponse200: t.Object({
    action: t.Literal('updateDirective', { description: 'The id of the action' }),
    data: t.Object({ directives: t.Array(DirectiveSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  deleteDirectiveParams: t.Object({
    directiveId: t.String({ format: 'uuid', example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  deleteDirectiveResponse200: t.Object({
    action: t.Literal('deleteDirective', { description: 'The id of the action' }),
    data: t.Object({ directives: t.Array(DirectiveSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  checkDirectiveParams: t.Object({
    directiveId: t.String({ format: 'uuid', example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  checkDirectiveResponse200: t.Object({
    action: t.Literal('checkDirective', { description: 'The id of the action' }),
    data: t.Object({ directives: t.Array(DirectiveSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type DirectivesModel = {
  [k in keyof typeof DirectivesModel]: UnwrapSchema<(typeof DirectivesModel)[k]>
}
