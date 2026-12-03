import { Elysia, t } from 'elysia'
import { ServiceInformationModel } from './model'

export const serviceInformation = new Elysia().get('/service_information', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 400: t.Void() },
  detail: {
    tags: ['Services'],
    summary: 'Retrieves the available REST API versions.',
    description:
      'Retrieves the available REST API versions.\n\nDocuSign Production system: https://www.docusign.net/restapi/service_information\nDocuSign Demo system: https://demo.docusign.net/restapi/service_information\n\nYou do not need an integration key to view the REST API versions and resources.',
    operationId: 'ServiceInformation_GetServiceInformation',
  },
})
