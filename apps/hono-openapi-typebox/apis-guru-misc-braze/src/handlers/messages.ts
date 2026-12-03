import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const messagesHandler = new Hono().get(
  '/messages/scheduled_broadcasts',
  describeRoute({
    description:
      'You can view a JSON list of upcoming and scheduled Campaigns and Canvases using the following information and parameters. The endpoint will return information about scheduled Campaigns and entry Canvases between now and the designated end_time (ISO 8601 format) specified in the request. Daily, recurring messages will only appear once with their next occurrence. Results returned in this endpoint are only for Campaigns and Canvases created and scheduled in Braze.\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "scheduled_broadcasts": [\n      # Example Canvas\n      {\n        "name" => String,\n        "id" => String,\n        "type" => "Canvas",\n        "tags" => [String tag names],\n        "next_send_time" => "YYYY-MM-DD HH:mm:ss" (may also include time zone if not local/intelligent delivery)\n        "schedule_type" => one of "local_time_zones", "intelligent_delivery", or the name of your company\'s time zone\n      },\n      # Example Campaign\n      {\n        "name" => String,\n        "id" => String,\n        "type" => "Campaign",\n        "tags" => [String tag names],\n        "next_send_time" => "YYYY-MM-DD HH:mm:ss" (may also include time zone if not local/intelligent delivery)\n        "schedule_type" => one of "local_time_zones", "intelligent_delivery", or the name of your company\'s time zone\n      },\n    ]\n}\n```',
    operationId: 'getUpcomingScheduledCampaignsAndCanvases',
    responses: { '200': { description: '' } },
    summary: 'Get Upcoming Scheduled Campaigns and Canvases',
    tags: ['Messaging', 'Schedule Mesages'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        end_time: Type.Optional(Type.String({ examples: ['2018-09-01T00:00:00-04:00'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
