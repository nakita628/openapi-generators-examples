import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorDetails2Schema,
  ErrorDetailsListSchema,
  FlowConfigSchema,
  InputFieldsSchema,
  PatchSchema,
  PatchRequestSchema,
  PresentationSchema,
  WebProfileSchema,
  WebProfileListSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorDetails2: ErrorDetails2Schema,
    ErrorDetailsList: ErrorDetailsListSchema,
    FlowConfig: FlowConfigSchema,
    InputFields: InputFieldsSchema,
    Patch: PatchSchema,
    PatchRequest: PatchRequestSchema,
    Presentation: PresentationSchema,
    WebProfile: WebProfileSchema,
    WebProfileList: WebProfileListSchema,
  })
  .get('/v1/payment-experience/web-profiles', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WebProfileList', 500: 'Error', default: 'Error' },
    detail: {
      tags: ['web-profiles'],
      summary: 'List web experience profiles',
      description:
        'Lists the latest 20 web experience profiles for a merchant or subject. To show details for these or additional profiles, you can show web experience profile details by ID.',
      operationId: 'web-profile.get-list',
      security: [
        { Oauth2: ['https://uri.paypal.com/services/payments/payment'] },
        { Oauth2: ['https://uri.paypal.com/services/payments/realtimepayment'] },
      ],
    },
  })
  .post('/v1/payment-experience/web-profiles', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.webProfileCreateHeaders,
    body: 'WebProfile',
    response: { 200: 'WebProfile', 201: 'WebProfile', 500: 'Error', default: 'Error' },
    detail: {
      tags: ['web-profiles'],
      summary: 'Create web experience profile',
      description:
        'Creates a web experience profile. In the JSON request body, specify the profile name and details.',
      operationId: 'web-profile.create',
      security: [
        { Oauth2: ['https://uri.paypal.com/services/payments/payment'] },
        { Oauth2: ['https://uri.paypal.com/services/payments/realtimepayment'] },
      ],
    },
  })
  .get('/v1/payment-experience/web-profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.webProfileGetParams,
    response: { 200: 'WebProfile', 500: 'Error', default: 'Error' },
    detail: {
      tags: ['web-profiles'],
      summary: 'Show web experience profile details by ID',
      description: 'Shows details for a web experience profile, by ID.',
      operationId: 'web-profile.get',
      security: [
        { Oauth2: ['https://uri.paypal.com/services/payments/payment'] },
        { Oauth2: ['https://uri.paypal.com/services/payments/realtimepayment'] },
      ],
    },
  })
  .put('/v1/payment-experience/web-profiles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.webProfileUpdateParams,
    body: 'WebProfile',
    response: { 204: t.Void(), 500: 'Error', default: 'Error' },
    detail: {
      tags: ['web-profiles'],
      summary: 'Update web experience profile',
      description:
        'Updates a web experience profile, by ID. In the JSON request body, specify the profile details. If your request omits any profile parameters, any previously set values for those parameters are removed.',
      operationId: 'web-profile.update',
      security: [
        { Oauth2: ['https://uri.paypal.com/services/payments/payment'] },
        { Oauth2: ['https://uri.paypal.com/services/payments/realtimepayment'] },
      ],
    },
  })
  .delete('/v1/payment-experience/web-profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.webProfileDeleteParams,
    response: { 204: t.Void(), 500: 'Error', default: 'Error' },
    detail: {
      tags: ['web-profiles'],
      summary: 'Delete web experience profile',
      description: 'Deletes a web experience profile, by ID.',
      operationId: 'web-profile.delete',
      security: [
        { Oauth2: ['https://uri.paypal.com/services/payments/payment'] },
        { Oauth2: ['https://uri.paypal.com/services/payments/realtimepayment'] },
      ],
    },
  })
  .patch('/v1/payment-experience/web-profiles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.webProfilePartialUpdateParams,
    body: 'PatchRequest',
    response: { 204: t.Void(), 500: 'Error', default: 'Error' },
    detail: {
      tags: ['web-profiles'],
      summary: 'Partially update web experience profile',
      description:
        'Partially-updates a web experience profile, by ID. In the JSON request body, specify a patch object, the path of the profile location to update, and a new value.',
      operationId: 'web-profile.partial-update',
      security: [
        { Oauth2: ['https://uri.paypal.com/services/payments/payment'] },
        { Oauth2: ['https://uri.paypal.com/services/payments/realtimepayment'] },
      ],
    },
  })
