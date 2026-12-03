import { Elysia, t } from 'elysia'
import { ActionValidatetemplateModel } from './model'

export const actionValidatetemplate = new Elysia()
  .get('/#Action=ValidateTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionValidatetemplateModel.GET_ValidateTemplateQuery,
    headers: ActionValidatetemplateModel.GET_ValidateTemplateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error.",
      operationId: 'GET_ValidateTemplate',
    },
  })
  .post('/#Action=ValidateTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionValidatetemplateModel.POST_ValidateTemplateQuery,
    headers: ActionValidatetemplateModel.POST_ValidateTemplateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error.",
      operationId: 'POST_ValidateTemplate',
    },
  })
