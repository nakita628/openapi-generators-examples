import { Elysia, t } from 'elysia'
import { MessagesModel } from './model'

export const messages = new Elysia().get('/messages/scheduled_broadcasts', ({ query }) => { throw new Error('Not implemented') }, {
  query: MessagesModel.getUpcomingScheduledCampaignsAndCanvasesQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Messaging', 'Schedule Mesages'],
    summary: 'Get Upcoming Scheduled Campaigns and Canvases',
    description:
      'You can view a JSON list of upcoming and scheduled Campaigns and Canvases using the following information and parameters. The endpoint will return information about scheduled Campaigns and entry Canvases between now and the designated end_time (ISO 8601 format) specified in the request. Daily, recurring messages will only appear once with their next occurrence. Results returned in this endpoint are only for Campaigns and Canvases created and scheduled in Braze.\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "scheduled_broadcasts": [\n      # Example Canvas\n      {\n        "name" => String,\n        "id" => String,\n        "type" => "Canvas",\n        "tags" => [String tag names],\n        "next_send_time" => "YYYY-MM-DD HH:mm:ss" (may also include time zone if not local/intelligent delivery)\n        "schedule_type" => one of "local_time_zones", "intelligent_delivery", or the name of your company\'s time zone\n      },\n      # Example Campaign\n      {\n        "name" => String,\n        "id" => String,\n        "type" => "Campaign",\n        "tags" => [String tag names],\n        "next_send_time" => "YYYY-MM-DD HH:mm:ss" (may also include time zone if not local/intelligent delivery)\n        "schedule_type" => one of "local_time_zones", "intelligent_delivery", or the name of your company\'s time zone\n      },\n    ]\n}\n```',
    operationId: 'getUpcomingScheduledCampaignsAndCanvases',
  },
})
