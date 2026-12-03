import { Elysia, t } from 'elysia'
import { LicenseModel } from './model'

export const license = new Elysia().get('/license/:license_id', ({ params }) => { throw new Error('Not implemented') }, {
  params: LicenseModel.licenses_readParams,
  response: { 200: t.Void() },
  detail: {
    tags: ['Licenses'],
    summary: 'Retrieve a license',
    description:
      'Retrieves the details of a license.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested license, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    operationId: 'licenses_read',
  },
})
