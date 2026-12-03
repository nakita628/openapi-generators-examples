import { t, type UnwrapSchema } from 'elysia'

export const AdminModel = {
  adminUpdateUserParams: t.Object({
    userId: t.String({ example: 'user_123', description: 'The ID of the user to update.' }),
  }),
  adminUpdateUserBody: t.Object(
    {
      role: t.Optional(t.UnionEnum(['user', 'admin'], { default: undefined })),
      bookmarkQuota: t.Optional(
        t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
      ),
      storageQuota: t.Optional(
        t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
      ),
      browserCrawlingEnabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    },
    {
      example: { role: 'admin', bookmarkQuota: 1000, storageQuota: 5000000000 },
      description: 'User update data',
    },
  ),
  adminUpdateUserResponse200: t.Object({
    success: t.Boolean({ description: 'Whether the update was successful.' }),
  }),
  adminTriggerRecrawlBody: t.Object(
    {
      crawlStatus: t.Optional(
        t.UnionEnum(['success', 'failure', 'pending', 'all'], {
          description:
            "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
          default: 'all',
        }),
      ),
      runInference: t.Optional(
        t.Boolean({ description: 'Whether to run AI inference after crawling.', default: false }),
      ),
      modifiedWithinSeconds: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          exclusiveMinimum: 0,
          description:
            'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        }),
      ),
    },
    { example: { crawlStatus: 'failure', runInference: false, modifiedWithinSeconds: 3600 } },
  ),
  adminTriggerRecrawlResponse200: t.Object({
    success: t.Boolean({ description: 'Whether the job was triggered successfully.' }),
  }),
  adminTriggerReindexBody: t.Object(
    {
      modifiedWithinSeconds: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          exclusiveMinimum: 0,
          description:
            'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        }),
      ),
    },
    { example: { modifiedWithinSeconds: 3600 } },
  ),
  adminTriggerReindexResponse200: t.Object({
    success: t.Boolean({ description: 'Whether the job was triggered successfully.' }),
  }),
  adminTriggerInferenceBody: t.Object(
    {
      type: t.UnionEnum(['tag', 'summarize'], {
        description:
          "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
        default: undefined,
      }),
      status: t.Optional(
        t.UnionEnum(['success', 'failure', 'pending', 'all'], {
          description:
            "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
          default: 'all',
        }),
      ),
      modifiedWithinSeconds: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          exclusiveMinimum: 0,
          description:
            'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        }),
      ),
    },
    { example: { type: 'tag', status: 'failure', modifiedWithinSeconds: 3600 } },
  ),
  adminTriggerInferenceResponse200: t.Object({
    success: t.Boolean({ description: 'Whether the job was triggered successfully.' }),
  }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
