import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ConfigSchema, PermissionDeniedResponse, UnauthenticatedResponse } from '../components'

export const configHandler = new Hono().get(
  '/config',
  describeRoute({
    operationId: 'get_config',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              sections: [
                {
                  name: 'core',
                  options: [{ key: 'dags_folder', value: '/home/user/my-dags-folder' }],
                },
                {
                  name: 'smtp',
                  options: [
                    { key: 'smtp_host', value: 'localhost' },
                    { key: 'smtp_mail_from', value: 'airflow@example.com' },
                  ],
                },
              ],
            },
            schema: resolver(Schema.toStandardSchemaV1(ConfigSchema)),
          },
          'text/plain': {
            example:
              '[core]\ndags_folder = /home/user/my-dags-folder\n[smtp]\nsmtp_host = localhost\nsmtp_mail_from =  airflow@example.com\n',
            schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
          },
        },
        description: 'Success.',
      },
      '401': UnauthenticatedResponse,
      '403': PermissionDeniedResponse,
    },
    summary: 'Get current configuration',
    tags: ['Config'],
  }),
  (c) => { throw new Error('Not implemented') },
)
