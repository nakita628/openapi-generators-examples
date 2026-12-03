import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AppPkgNotificationSchema,
  _204Response,
  _401Response,
  _403Response,
  _404Response,
  _429Response,
} from '../components'

export const userDefinedNotificationHandler = new Hono().post(
  '/user_defined_notification',
  describeRoute({
    description: 'Registers a notification endpoint to notify application package operations',
    operationId: 'app_pkg_notificationPOST',
    responses: {
      '204': _204Response,
      '401': _401Response,
      '403': _403Response,
      '404': _404Response,
      '429': _429Response,
    },
    summary: 'Registers a notification endpoint to notify application package operations',
    tags: ['app-pkgm-notifications'],
  }),
  validator('json', Schema.toStandardSchemaV1(AppPkgNotificationSchema)),
  (c) => { throw new Error('Not implemented') },
)
