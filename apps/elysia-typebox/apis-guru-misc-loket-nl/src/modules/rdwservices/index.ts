import { Elysia, t } from 'elysia'
import { RdwservicesModel } from './model'

export const rdwservices = new Elysia().get(
  '/rdwservices/additionaltaxliability',
  ({ query, headers }) => { throw new Error('Not implemented') },
  {
    query: RdwservicesModel.GetAdditionalTaxliabilityByLicensePlateNumberQuery,
    headers: RdwservicesModel.GetAdditionalTaxliabilityByLicensePlateNumberHeaders,
    response: {
      200: t.Void(),
      400: RdwservicesModel.GetAdditionalTaxliabilityByLicensePlateNumberResponse400,
      401: RdwservicesModel.GetAdditionalTaxliabilityByLicensePlateNumberResponse401,
      403: RdwservicesModel.GetAdditionalTaxliabilityByLicensePlateNumberResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Fiscal company car'],
      summary: 'Acquire the additional tax liability by the license plate number (company car)',
      description:
        '__Activity name:__ GetAdditionalTaxliabilityByLicensePlateNumber\n\nThis endpoint allows the user to acquire values for specific properties in the company car resource. This endpoint will require a license plate number (vehicle registration number), and will return aggregated data based on its RDW-registration.\n',
      operationId: 'GetAdditionalTaxliabilityByLicensePlateNumber',
    },
  },
)
