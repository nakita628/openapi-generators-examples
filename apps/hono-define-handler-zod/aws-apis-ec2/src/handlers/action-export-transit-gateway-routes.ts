import { Hono } from 'hono'
import {
  getActionExportTransitGatewayRoutesHandler,
  postActionExportTransitGatewayRoutesHandler,
} from '../routes'

export const actionExportTransitGatewayRoutesHandler = new Hono()
  .get(
    '/#Action=ExportTransitGatewayRoutes',
    getActionExportTransitGatewayRoutesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ExportTransitGatewayRoutes',
    postActionExportTransitGatewayRoutesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
