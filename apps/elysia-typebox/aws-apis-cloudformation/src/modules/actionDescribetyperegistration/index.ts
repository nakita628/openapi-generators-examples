import { Elysia, t } from 'elysia'
import { ActionDescribetyperegistrationModel } from './model'

export const actionDescribetyperegistration = new Elysia()
  .get('/#Action=DescribeTypeRegistration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetyperegistrationModel.GET_DescribeTypeRegistrationQuery,
    headers: ActionDescribetyperegistrationModel.GET_DescribeTypeRegistrationHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns information about an extension's registration, including its current status and type and version identifiers.</p> <p>When you initiate a registration request using <a>RegisterType</a>, you can then use <a>DescribeTypeRegistration</a> to monitor the progress of that registration request.</p> <p>Once the registration request has completed, use <a>DescribeType</a> to return detailed information about an extension.</p>",
      operationId: 'GET_DescribeTypeRegistration',
    },
  })
  .post('/#Action=DescribeTypeRegistration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetyperegistrationModel.POST_DescribeTypeRegistrationQuery,
    headers: ActionDescribetyperegistrationModel.POST_DescribeTypeRegistrationHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns information about an extension's registration, including its current status and type and version identifiers.</p> <p>When you initiate a registration request using <a>RegisterType</a>, you can then use <a>DescribeTypeRegistration</a> to monitor the progress of that registration request.</p> <p>Once the registration request has completed, use <a>DescribeType</a> to return detailed information about an extension.</p>",
      operationId: 'POST_DescribeTypeRegistration',
    },
  })
