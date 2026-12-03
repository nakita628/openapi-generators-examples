import { Elysia, t } from 'elysia'
import { ChamberofcommerceModel } from './model'

export const chamberofcommerce = new Elysia().get(
  '/chamberofcommerce/:chamberOfCommerceNumber/companyinformation',
  ({ params, headers }) => { throw new Error('Not implemented') },
  {
    params: ChamberofcommerceModel.GetCompanyInformationByChamberOfCommerceNumberParams,
    headers: ChamberofcommerceModel.GetCompanyInformationByChamberOfCommerceNumberHeaders,
    response: {
      200: t.Void(),
      400: ChamberofcommerceModel.GetCompanyInformationByChamberOfCommerceNumberResponse400,
      401: ChamberofcommerceModel.GetCompanyInformationByChamberOfCommerceNumberResponse401,
      403: ChamberofcommerceModel.GetCompanyInformationByChamberOfCommerceNumberResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Chamber of commerce'],
      summary: 'Acquire company information',
      description:
        '__Activity name:__ GetCompanyInformationByChamberOfCommerceNumber\n\nThis endpoint allows the user to acquire basic company information for a specific chamber of commerce number.\n',
      operationId: 'GetCompanyInformationByChamberOfCommerceNumber',
    },
  },
)
