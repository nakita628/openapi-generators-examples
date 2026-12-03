import { t, type UnwrapSchema } from 'elysia'
import { CodedErrorSchema, DraftSchema, JsonSuccessBaseSchema } from '../../components/schemas'

export const DraftsModel = {
  getDraftsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 3,
            description:
              'The number of drafts the user currently has. Also the\nnumber of drafts returned under "drafts".\n',
          }),
        ),
        drafts: t.Optional(
          t.Array(DraftSchema, {
            description:
              "Returns all of the current user's drafts, in order of last edit time\n(with the most recently edited draft appearing first).\n",
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          count: 3,
          drafts: [
            {
              id: 1,
              type: 'stream',
              to: [3],
              topic: 'sync drafts',
              content: "Let's add backend support for syncing drafts.",
              timestamp: 1595479019,
            },
            {
              id: 2,
              type: 'private',
              to: [4],
              topic: '',
              content: 'What if we made it possible to sync drafts in Zulip?',
              timestamp: 1595479019,
            },
            {
              id: 3,
              type: 'private',
              to: [4, 10],
              topic: '',
              content: 'What if we made it possible to sync drafts in Zulip?',
              timestamp: 1595479019,
            },
          ],
        },
      },
    ),
  ]),
  createDraftsBody: t.Object({
    drafts: t.Optional(
      t.ArrayQuery(DraftSchema, {
        example: [
          {
            type: 'stream',
            to: [1],
            topic: 'questions',
            content: 'What are the contribution guidelines for this project?',
            timestamp: 1595479019,
          },
        ],
        description: 'A JSON-encoded list of containing new draft objects.\n',
      }),
    ),
  }),
  createDraftsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        ids: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            description:
              'An array of the IDs for the drafts that were just created in the same\norder as they were submitted.\n',
          }),
        ),
      },
      { additionalProperties: false, example: { result: 'success', msg: '', ids: [1, 2, 3] } },
    ),
  ]),
  createDraftsResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  deleteDraftParams: t.Object({ draft_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteDraftResponse404: t.Intersect([CodedErrorSchema, t.Unknown()]),
  editDraftParams: t.Object({ draft_id: t.Integer({ maximum: 9007199254740991 }) }),
  editDraftBody: t.Object({ draft: t.Intersect([DraftSchema, t.Unknown()]) }),
  editDraftResponse404: t.Intersect([CodedErrorSchema, t.Unknown()]),
} as const

export type DraftsModel = { [k in keyof typeof DraftsModel]: UnwrapSchema<(typeof DraftsModel)[k]> }
