import { t, type UnwrapSchema } from 'elysia'

export const UserContentModel = {
  GETUserContentByDateJsonQuery: t.Object({ date: t.Optional(t.String()) }),
  GETUserContentByDateJsonResponse200: t.Object({
    copyright: t.Optional(t.String()),
    debug: t.Optional(t.Object({ version: t.Optional(t.Number()) })),
    results: t.Optional(
      t.Object({
        api_timestamp: t.Optional(t.String()),
        comments: t.Optional(
          t.Array(
            t.Object({
              approveDate: t.Optional(t.String()),
              assetID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              assetURL: t.Optional(t.String()),
              commentBody: t.Optional(t.String()),
              commentID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              commentSequence: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              commentTitle: t.Optional(t.String()),
              commentType: t.Optional(t.String()),
              createDate: t.Optional(t.String()),
              editorsSelection: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              lft: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              parentID: t.Optional(t.Unknown()),
              recommendationCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              replies: t.Optional(t.Array(t.Object({}))),
              replyCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              rgt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              status: t.Optional(t.String()),
              statusID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              updateDate: t.Optional(t.String()),
              userDisplayName: t.Optional(t.String()),
              userID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              userLocation: t.Optional(t.String()),
              userTitle: t.Optional(t.String()),
              userURL: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
        ),
        totalCommentsFound: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalCommentsReturned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    status: t.Optional(t.String()),
  }),
  GETUserContentRecentJsonResponse200: t.Object({
    copyright: t.Optional(t.String()),
    debug: t.Optional(t.Object({ version: t.Optional(t.Number()) })),
    results: t.Optional(
      t.Object({
        api_timestamp: t.Optional(t.String()),
        comments: t.Optional(
          t.Array(
            t.Object({
              approveDate: t.Optional(t.String()),
              asset: t.Optional(
                t.Object({
                  'all-properties': t.Optional(
                    t.Array(
                      t.Object({
                        description: t.Optional(t.String()),
                        name: t.Optional(t.String()),
                        properties: t.Optional(t.Array(t.Object({}))),
                      }),
                    ),
                  ),
                  assetID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  assetTitle: t.Optional(t.String()),
                  assetURL: t.Optional(t.String()),
                  createDate: t.Optional(t.String()),
                  labels: t.Optional(t.Array(t.Object({}))),
                  properties: t.Optional(
                    t.Object({
                      'automoderation-on': t.Optional(
                        t.Object({
                          groupID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                          taxonomyID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        }),
                      ),
                      'comment-list-sort-editors': t.Optional(
                        t.Object({
                          groupID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                          taxonomyID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        }),
                      ),
                      'reached-max-com-off': t.Optional(
                        t.Object({
                          groupID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                          taxonomyID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        }),
                      ),
                    }),
                  ),
                  source: t.Optional(t.String()),
                  taxonomy: t.Optional(t.String()),
                  text: t.Optional(t.Array(t.Object({}))),
                  updateDate: t.Optional(t.String()),
                  vendorID: t.Optional(t.String()),
                }),
              ),
              assetID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              commentBody: t.Optional(t.String()),
              commentID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              commentSequence: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              commentTitle: t.Optional(t.String()),
              commentType: t.Optional(t.String()),
              createDate: t.Optional(t.String()),
              display_name: t.Optional(t.String()),
              editorsSelection: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              location: t.Optional(t.String()),
              parentID: t.Optional(t.Unknown()),
              recommendationCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              replies: t.Optional(t.Array(t.Object({}))),
              status: t.Optional(t.String()),
              statusID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              updateDate: t.Optional(t.String()),
              userDisplayName: t.Optional(t.String()),
              userID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              userLocation: t.Optional(t.String()),
              userTitle: t.Optional(t.String()),
              userURL: t.Optional(t.String()),
            }),
          ),
        ),
        totalCommentsReturned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    status: t.Optional(t.String()),
  }),
  GETUserContentUrlJsonQuery: t.Object({ url: t.Optional(t.String()) }),
  GETUserContentUrlJsonResponse200: t.Object({
    copyright: t.Optional(t.String()),
    debug: t.Optional(t.Object({ version: t.Optional(t.Number()) })),
    results: t.Optional(
      t.Object({
        api_timestamp: t.Optional(t.String()),
        callerID: t.Optional(t.Unknown()),
        comments: t.Optional(
          t.Array(
            t.Object({
              approveDate: t.Optional(t.String()),
              commentBody: t.Optional(t.String()),
              commentID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              commentSequence: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              commentTitle: t.Optional(t.String()),
              commentType: t.Optional(t.String()),
              createDate: t.Optional(t.String()),
              depth: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              editorsSelection: t.Optional(t.Boolean()),
              parentID: t.Optional(t.Unknown()),
              parentUserDisplayName: t.Optional(t.Unknown()),
              permID: t.Optional(t.String()),
              picURL: t.Optional(t.String()),
              recommendations: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              recommendedFlag: t.Optional(t.Unknown()),
              replies: t.Optional(t.Array(t.Unknown())),
              replyCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              reportAbuseFlag: t.Optional(t.Unknown()),
              sharing: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              status: t.Optional(t.String()),
              timespeople: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              trusted: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              updateDate: t.Optional(t.String()),
              userDisplayName: t.Optional(t.String()),
              userID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              userLocation: t.Optional(t.String()),
              userTitle: t.Optional(t.Unknown()),
              userURL: t.Optional(t.Unknown()),
            }),
          ),
        ),
        depthLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        filter: t.Optional(t.Union([t.String(), t.Null()])),
        page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        replyLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        sort: t.Optional(t.String()),
        totalCommentsFound: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalCommentsReturned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalEditorsSelectionFound: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalEditorsSelectionReturned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalParentCommentsFound: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalParentCommentsReturned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalRecommendationsFound: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalRecommendationsReturned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalReplyCommentsFound: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalReplyCommentsReturned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalReporterReplyCommentsFound: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalReporterReplyCommentsReturned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    status: t.Optional(t.String()),
  }),
  GETUserContentUserJsonQuery: t.Object({
    userID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GETUserContentUserJsonResponse200: t.Object({
    copyright: t.Optional(t.String()),
    debug: t.Optional(t.Object({ version: t.Optional(t.Number()) })),
    results: t.Optional(
      t.Object({
        api_timestamp: t.Optional(t.String()),
        comments: t.Optional(
          t.Array(
            t.Object({
              approveDate: t.Optional(t.String()),
              asset: t.Optional(
                t.Object({
                  'all-properties': t.Optional(
                    t.Array(
                      t.Object({
                        description: t.Optional(t.String()),
                        name: t.Optional(t.String()),
                        properties: t.Optional(t.Array(t.Object({}))),
                      }),
                    ),
                  ),
                  assetID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  assetTitle: t.Optional(t.String()),
                  assetURL: t.Optional(t.String()),
                  createDate: t.Optional(t.String()),
                  labels: t.Optional(
                    t.Array(
                      t.Object({
                        labelID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        labelName: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  properties: t.Optional(
                    t.Object({
                      'automoderation-off': t.Optional(
                        t.Object({
                          groupID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                          taxonomyID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        }),
                      ),
                      'comment-list-sort-approvedate-desc': t.Optional(
                        t.Object({
                          groupID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                          taxonomyID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        }),
                      ),
                      'reached-max-com-on': t.Optional(
                        t.Object({
                          groupID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                          taxonomyID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        }),
                      ),
                    }),
                  ),
                  source: t.Optional(t.String()),
                  taxonomy: t.Optional(t.String()),
                  text: t.Optional(t.Array(t.Object({}))),
                  updateDate: t.Optional(t.String()),
                  vendorID: t.Optional(t.String()),
                }),
              ),
              commentBody: t.Optional(t.String()),
              commentID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              commentSequence: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              commentTitle: t.Optional(t.String()),
              commentType: t.Optional(t.String()),
              createDate: t.Optional(t.String()),
              editorsSelection: t.Optional(t.Boolean()),
              labels: t.Optional(t.Array(t.Object({}))),
              parentID: t.Optional(t.Unknown()),
              permid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              picURL: t.Optional(t.String()),
              recommendations: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              replies: t.Optional(t.Array(t.Object({}))),
              replyCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              status: t.Optional(t.String()),
              updateDate: t.Optional(t.String()),
              userDisplayName: t.Optional(t.Unknown()),
              userID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              userLocation: t.Optional(t.Unknown()),
              userSubmittedDisplayName: t.Optional(t.String()),
              userSubmittedLocation: t.Optional(t.String()),
              userSubmittedTitle: t.Optional(t.Unknown()),
              userSubmittedURL: t.Optional(t.Unknown()),
              userTitle: t.Optional(t.Unknown()),
              userURL: t.Optional(t.Unknown()),
            }),
          ),
        ),
        totalCommentsFound: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalCommentsReturned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    status: t.Optional(t.String()),
  }),
} as const

export type UserContentModel = {
  [k in keyof typeof UserContentModel]: UnwrapSchema<(typeof UserContentModel)[k]>
}
