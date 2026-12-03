import { Elysia, t } from 'elysia'
import { ActionDeactivatetypeModel } from './model'

export const actionDeactivatetype = new Elysia()
  .get('/#Action=DeactivateType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeactivatetypeModel.GET_DeactivateTypeQuery,
    headers: ActionDeactivatetypeModel.GET_DeactivateTypeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Deactivates a public extension that was previously activated in this account and Region.</p> <p>Once deactivated, an extension can't be used in any CloudFormation operation. This includes stack update operations where the stack template includes the extension, even if no updates are being made to the extension. In addition, deactivated extensions aren't automatically updated if a new version of the extension is released.</p>",
      operationId: 'GET_DeactivateType',
    },
  })
  .post('/#Action=DeactivateType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeactivatetypeModel.POST_DeactivateTypeQuery,
    headers: ActionDeactivatetypeModel.POST_DeactivateTypeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Deactivates a public extension that was previously activated in this account and Region.</p> <p>Once deactivated, an extension can't be used in any CloudFormation operation. This includes stack update operations where the stack template includes the extension, even if no updates are being made to the extension. In addition, deactivated extensions aren't automatically updated if a new version of the extension is released.</p>",
      operationId: 'POST_DeactivateType',
    },
  })
