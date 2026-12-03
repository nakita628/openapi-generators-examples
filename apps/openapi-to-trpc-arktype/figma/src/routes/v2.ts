import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FolderSchema,
  ResponsePaginationSchema,
  WebhookV2EventSchema,
  WebhookV2RequestSchema,
  WebhookV2Schema,
  WebhookV2StatusSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2TeamsTeamIdFolders: t.procedure
    .input(type({ team_id: 'string' }))
    .output(
      type({
        name: type('string').describe("The team's name."),
        folders: type(FolderSchema)
          .array()
          .describe(
            "An array of the team's top-level folders. Each folder's `parent_folder_id` is null.",
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FoldersFolderIdFolders: t.procedure
    .input(type({ folder_id: 'string' }))
    .output(
      type({
        name: type('string').describe("The parent folder's name."),
        folders: type(FolderSchema)
          .array()
          .describe(
            "An array of the folder's direct subfolders. Each subfolder's `parent_folder_id` equals the requested folder's ID.",
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FoldersFolderIdFiles: t.procedure
    .input(type({ folder_id: 'string', 'branch_data?': 'boolean' }))
    .output(
      type({
        name: type('string').describe("The folder's name."),
        files: type(
          type({
            key: type('string').describe("The file's key."),
            name: type('string').describe("The file's name."),
            'thumbnail_url?': type('string').describe("The file's thumbnail URL."),
            last_modified: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The UTC ISO 8601 time at which the file was last modified.'),
            'branches?': type(
              type({
                key: type('string').describe("The branch's file key."),
                name: type('string').describe("The branch's name."),
                'thumbnail_url?': type('string').describe("The branch's thumbnail URL."),
                last_modified: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('The UTC ISO 8601 time at which the branch was last modified.'),
              }),
            )
              .array()
              .describe(
                "Present only when `branch_data` is true and the file has branches. An array of the file's branches.",
              ),
          }),
        )
          .array()
          .describe('An array of the files directly in the folder.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FoldersFolderIdMeta: t.procedure
    .input(type({ folder_id: 'string' }))
    .output(
      type({
        id: type('string').describe('The ID of the folder.'),
        name: type('string').describe('The name of the folder.'),
        thumbnail_url: type('string | null').describe(
          'A URL to a thumbnail image of the folder. Null if the folder has no files.',
        ),
        file_count: type('number.integer').describe('The number of files in the folder.'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the folder was last updated.'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The UTC ISO 8601 time at which the folder was created.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Webhooks: t.procedure
    .input(
      type({
        'context?': 'string',
        'context_id?': 'string',
        'plan_api_id?': 'string',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        webhooks: type(WebhookV2Schema).array().describe('An array of webhooks.'),
        'pagination?': ResponsePaginationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Webhooks: t.procedure
    .input(
      type({
        event_type: WebhookV2EventSchema,
        'team_id?': type('string').describe(
          "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
        ),
        context: type('string').describe(
          'Context to create the webhook for. Must be "team", "project", or "file".',
        ),
        context_id: type('string').describe(
          'The id of the context you want to receive updates about.',
        ),
        endpoint: type('string').describe(
          'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
        ),
        passcode: type('string').describe(
          'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
        ),
        'status?': WebhookV2StatusSchema.describe(
          'State of the webhook, including any error state it may be in',
        ),
        'description?': type('string').describe(
          'User provided description or name for the webhook. Max length 150 characters.',
        ),
      }),
    )
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookId: t.procedure
    .input(type({ webhook_id: 'string' }))
    .output(WebhookV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2WebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: 'string',
        event_type: WebhookV2EventSchema,
        endpoint: type('string').describe(
          'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
        ),
        passcode: type('string').describe(
          'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
        ),
        'status?': WebhookV2StatusSchema.describe(
          'State of the webhook, including any error state it may be in',
        ),
        'description?': type('string').describe(
          'User provided description or name for the webhook. Max length 150 characters.',
        ),
        team_id: 'unknown',
      }),
    )
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WebhooksWebhookId: t.procedure
    .input(type({ webhook_id: 'string' }))
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TeamsTeamIdWebhooks: t.procedure
    .input(type({ team_id: 'string' }))
    .output(type({ webhooks: type(WebhookV2Schema).array().describe('An array of webhooks.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookIdRequests: t.procedure
    .input(type({ webhook_id: 'string' }))
    .output(
      type({
        requests: type(WebhookV2RequestSchema).array().describe('An array of webhook requests.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
