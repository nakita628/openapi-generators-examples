import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { JsonSuccessBaseSchema } from '../components'

export const markAllAsReadHandler = new Hono().post(
  '/mark_all_as_read',
  describeRoute({
    deprecated: true,
    operationId: 'mark-all-as-read',
    summary: 'Mark all messages as read',
    tags: ['messages'],
    description:
      'Marks all of the current user\'s unread messages as read.\n\nBecause this endpoint marks messages as read in batches, it is possible\nfor the request to time out after only marking some messages as read.\nWhen this happens, the `complete` boolean field in the success response\nwill be `false`. Clients should repeat the request when handling such a\nresponse. If all messages were marked as read, then the success response\nwill return `"complete": true`.\n\n**Changes**: Deprecated; clients should use the [update personal message\nflags for narrow](/api/update-message-flags-for-narrow) endpoint instead\nas this endpoint will be removed in a future release.\n\nBefore Zulip 8.0 (feature level 211), if the server\'s\nprocessing was interrupted by a timeout, but some messages were marked\nas read, then it would return `"result": "partially_completed"`, along\nwith a `code` field for an error string, in the success response to\nindicate that there was a timeout and that the client should repeat the\nrequest.\n\nBefore Zulip 6.0 (feature level 153), this request did a single atomic\noperation, which could time out with 10,000s of unread messages to mark\nas read. As of this feature level, messages are marked as read in\nbatches, starting with the newest messages, so that progress is made\neven if the request times out. And, instead of returning an error when\nthe request times out and some messages have been marked as read, a\nsuccess response with `"result": "partially_completed"` is returned.\n',
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([
                JsonSuccessBaseSchema,
                v.pipe(
                  v.strictObject({
                    result: v.optional(v.any()),
                    msg: v.optional(v.any()),
                    ignored_parameters_unsupported: v.optional(v.any()),
                    complete: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether all unread messages were marked as read.\n\nWill be `false` if the request successfully marked\nsome, but not all, messages as read.\n',
                      ),
                    ),
                  }),
                  v.metadata({ examples: [{ msg: '', result: 'success', complete: true }] }),
                ),
              ]),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
