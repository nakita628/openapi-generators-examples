import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionExporttransitgatewayroutesModel } from './model'

export const actionExporttransitgatewayroutes = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=ExportTransitGatewayRoutes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionExporttransitgatewayroutesModel.GET_ExportTransitGatewayRoutesQuery,
    headers: ActionExporttransitgatewayroutesModel.GET_ExportTransitGatewayRoutesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Exports routes from the specified transit gateway route table to the specified S3 bucket. By default, all routes are exported. Alternatively, you can filter by CIDR range.</p> <p>The routes are saved to the specified bucket in a JSON file. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html#tgw-export-route-tables">Export Route Tables to Amazon S3</a> in <i>Transit Gateways</i>.</p>',
      operationId: 'GET_ExportTransitGatewayRoutes',
    },
  })
  .post('/#Action=ExportTransitGatewayRoutes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionExporttransitgatewayroutesModel.POST_ExportTransitGatewayRoutesQuery,
    headers: ActionExporttransitgatewayroutesModel.POST_ExportTransitGatewayRoutesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Exports routes from the specified transit gateway route table to the specified S3 bucket. By default, all routes are exported. Alternatively, you can filter by CIDR range.</p> <p>The routes are saved to the specified bucket in a JSON file. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html#tgw-export-route-tables">Export Route Tables to Amazon S3</a> in <i>Transit Gateways</i>.</p>',
      operationId: 'POST_ExportTransitGatewayRoutes',
    },
  })
