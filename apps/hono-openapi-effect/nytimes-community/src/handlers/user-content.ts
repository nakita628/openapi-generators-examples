import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const userContentHandler = new Hono()
  .get(
    '/user-content/by-date.json',
    describeRoute({
      description: '',
      operationId: 'GET_user-content-by-date-json',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    copyright:
                      'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                    debug: { version: 3.1 },
                    results: {
                      api_timestamp: '1458149967',
                      comments: [
                        {
                          approveDate: '1451710808',
                          assetID: 3444599,
                          assetURL: 'http://cooking.nytimes.com/recipes/1017904',
                          commentBody:
                            'We used black eyed peas and kale (couldn&#x27;t find mustard greens), and this recipe is fantastic! With cornbread it was perfect!',
                          commentID: 17096625,
                          commentSequence: 17096625,
                          commentTitle: '<br/>',
                          commentType: 'comment',
                          createDate: '1451710797',
                          editorsSelection: 0,
                          lft: 42,
                          parentID: null,
                          recommendationCount: 0,
                          replies: [],
                          replyCount: 0,
                          rgt: 43,
                          status: 'approved',
                          statusID: 2,
                          updateDate: '1451710808',
                          userDisplayName: 'Sharon',
                          userID: 72856041,
                          userLocation: '<br/>',
                          userTitle: 'NULL',
                          userURL: 72856041,
                        },
                      ],
                      totalCommentsFound: 4121,
                      totalCommentsReturned: 25,
                    },
                    status: 'OK',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    copyright: Schema.optionalKey(Schema.String),
                    debug: Schema.optionalKey(
                      Schema.Struct({ version: Schema.optionalKey(Schema.Number) }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Struct({
                        api_timestamp: Schema.optionalKey(Schema.String),
                        comments: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              approveDate: Schema.optionalKey(Schema.String),
                              assetID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              assetURL: Schema.optionalKey(Schema.String),
                              commentBody: Schema.optionalKey(Schema.String),
                              commentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              commentSequence: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              commentTitle: Schema.optionalKey(Schema.String),
                              commentType: Schema.optionalKey(Schema.String),
                              createDate: Schema.optionalKey(Schema.String),
                              editorsSelection: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              lft: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              parentID: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              recommendationCount: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              replies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              replyCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              rgt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              status: Schema.optionalKey(Schema.String),
                              statusID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              updateDate: Schema.optionalKey(Schema.String),
                              userDisplayName: Schema.optionalKey(Schema.String),
                              userID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              userLocation: Schema.optionalKey(Schema.String),
                              userTitle: Schema.optionalKey(Schema.String),
                              userURL: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                          ),
                        ),
                        totalCommentsFound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        totalCommentsReturned: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                      }),
                    ),
                    status: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ 'api-key': [] }],
      summary: 'Comments by Date',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ date: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user-content/recent.json',
    describeRoute({
      description: '',
      operationId: 'GET_user-content-recent-json',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    copyright:
                      'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                    debug: { version: 3.1 },
                    results: {
                      api_timestamp: '1458149501',
                      comments: [
                        {
                          approveDate: '1458149469',
                          asset: {
                            'all-properties': [
                              { description: 'Not in a group', name: 'no-group', properties: [] },
                            ],
                            assetID: 3449092,
                            assetTitle:
                              'Kasich, the Boulder Between the G.O.P. and Trump (16collins)',
                            assetURL:
                              'http://www.nytimes.com/2016/03/16/opinion/campaign-stops/kasich-the-boulder-between-the-gop.html',
                            createDate: '1458096538',
                            labels: [],
                            properties: {
                              'automoderation-on': { groupID: 2, taxonomyID: 364114 },
                              'comment-list-sort-editors': { groupID: 1, taxonomyID: 364114 },
                              'reached-max-com-off': { groupID: 3, taxonomyID: 9188 },
                            },
                            source: 'url',
                            taxonomies: [[{ name: 'opinion', taxonomyID: 9188 }]],
                            taxonomy:
                              'opinion/Kasich, the Boulder Between the G.O.P. and Trump (16collins)',
                            text: [],
                            updateDate: '1458149477',
                            vendorID: 'MQdKLYFNCfZ7XvixkGz2rw==',
                          },
                          assetID: 3449092,
                          commentBody:
                            "Two things to know about our Governor Kasich. First, he was one of the few Republican governors to accept Obamacare and Medicaid expansion in Ohio, despite the efforts of legislators from his party. Second, as Gail Collins pointed out, he has done everything in his power to eliminate access to safe abortion in Ohio. This will soon include a bill he is expected to sign that will make it illegal for women to have an abortion after learning their fetus has Down's syndrome. Like most candidates these days, we have to take the good with the bad.",
                          commentID: 17912830,
                          commentSequence: 17912830,
                          commentTitle: '<br/>',
                          commentType: 'comment',
                          createDate: '1458149421',
                          display_name: 'DD',
                          editorsSelection: 0,
                          location: 'Cincinnati, OH',
                          parentID: null,
                          recommendationCount: 0,
                          replies: [],
                          status: 'approved',
                          statusID: 2,
                          updateDate: '1458149469',
                          userDisplayName: 'DD',
                          userID: 64507566,
                          userLocation: 'Cincinnati, OH',
                          userTitle: 'NULL',
                          userURL: 'NULL',
                        },
                      ],
                      totalCommentsReturned: 25,
                    },
                    status: 'OK',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    copyright: Schema.optionalKey(Schema.String),
                    debug: Schema.optionalKey(
                      Schema.Struct({ version: Schema.optionalKey(Schema.Number) }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Struct({
                        api_timestamp: Schema.optionalKey(Schema.String),
                        comments: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              approveDate: Schema.optionalKey(Schema.String),
                              asset: Schema.optionalKey(
                                Schema.Struct({
                                  'all-properties': Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Struct({
                                        description: Schema.optionalKey(Schema.String),
                                        name: Schema.optionalKey(Schema.String),
                                        properties: Schema.optionalKey(
                                          Schema.Array(Schema.Struct({})),
                                        ),
                                      }),
                                    ),
                                  ),
                                  assetID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  assetTitle: Schema.optionalKey(Schema.String),
                                  assetURL: Schema.optionalKey(Schema.String),
                                  createDate: Schema.optionalKey(Schema.String),
                                  labels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                                  properties: Schema.optionalKey(
                                    Schema.Struct({
                                      'automoderation-on': Schema.optionalKey(
                                        Schema.Struct({
                                          groupID: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()),
                                          ),
                                          taxonomyID: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()),
                                          ),
                                        }),
                                      ),
                                      'comment-list-sort-editors': Schema.optionalKey(
                                        Schema.Struct({
                                          groupID: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()),
                                          ),
                                          taxonomyID: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()),
                                          ),
                                        }),
                                      ),
                                      'reached-max-com-off': Schema.optionalKey(
                                        Schema.Struct({
                                          groupID: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()),
                                          ),
                                          taxonomyID: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()),
                                          ),
                                        }),
                                      ),
                                    }),
                                  ),
                                  source: Schema.optionalKey(Schema.String),
                                  taxonomy: Schema.optionalKey(Schema.String),
                                  text: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                                  updateDate: Schema.optionalKey(Schema.String),
                                  vendorID: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              assetID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              commentBody: Schema.optionalKey(Schema.String),
                              commentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              commentSequence: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              commentTitle: Schema.optionalKey(Schema.String),
                              commentType: Schema.optionalKey(Schema.String),
                              createDate: Schema.optionalKey(Schema.String),
                              display_name: Schema.optionalKey(Schema.String),
                              editorsSelection: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              location: Schema.optionalKey(Schema.String),
                              parentID: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              recommendationCount: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              replies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              status: Schema.optionalKey(Schema.String),
                              statusID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              updateDate: Schema.optionalKey(Schema.String),
                              userDisplayName: Schema.optionalKey(Schema.String),
                              userID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              userLocation: Schema.optionalKey(Schema.String),
                              userTitle: Schema.optionalKey(Schema.String),
                              userURL: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        totalCommentsReturned: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                      }),
                    ),
                    status: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ 'api-key': [] }],
      summary: 'Recent User Comments',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user-content/url.json',
    describeRoute({
      description: '',
      operationId: 'GET_user-content-url-json',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    copyright:
                      'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                    debug: { version: 3.1 },
                    results: {
                      api_timestamp: '1455718117',
                      callerID: null,
                      comments: [
                        {
                          approveDate: '1199322293',
                          commentBody:
                            'I have always wondered how much energy US would save if it shut down Vegas? Can you imagine the amount of electricity consumed on the strip, the ice melted for its water supply - all in the name of gambling? That\'s the kind of consumerism I would like to see halted. Same goes for all the downtown skylines which cause so much light pollution. Even a simple thing like having an "off" switch in the homes rather than just power outlets would save a lot of energy and hopefully make a huge difference in the "consumption footprint." Can American live with that?<br/><br/>As for the growing economies of China & India: the increased industrialization has also increased environmental pollution in those countries. West has conveniently handed down it\'s dirty work to them. And at the same time we have Americans screaming about lost jobs. When will they realize that they can\'t have it both ways?<br/><br/>All in all they are acting like spoilt brats who have realized that they are no longer the teacher\'s favorite. Is it surprising that other folks hate you for your spoilt ways, at the same time envying how you have it so easy?<br/><br/>',
                          commentID: 20831,
                          commentSequence: 138,
                          commentTitle: '',
                          commentType: 'comment',
                          createDate: '1199309173',
                          depth: 1,
                          editorsSelection: false,
                          parentID: null,
                          parentUserDisplayName: null,
                          permID: '138',
                          picURL: 'http://graphics8.nytimes.com/images/apps/timespeople/none.png',
                          recommendations: 5,
                          recommendedFlag: null,
                          replies: [],
                          replyCount: 0,
                          reportAbuseFlag: null,
                          sharing: 0,
                          status: 'approved',
                          timespeople: 1,
                          trusted: 0,
                          updateDate: '1199322293',
                          userDisplayName: 'byakushi',
                          userID: 44150303,
                          userLocation: 'US',
                          userTitle: null,
                          userURL: null,
                        },
                      ],
                      depthLimit: 0,
                      filter: '',
                      page: 1,
                      replyLimit: 3,
                      sort: 'oldest',
                      totalCommentsFound: 138,
                      totalCommentsReturned: 25,
                      totalEditorsSelectionFound: 13,
                      totalEditorsSelectionReturned: 1,
                      totalParentCommentsFound: 138,
                      totalParentCommentsReturned: 25,
                      totalRecommendationsFound: 118,
                      totalRecommendationsReturned: 23,
                      totalReplyCommentsFound: 0,
                      totalReplyCommentsReturned: 0,
                      totalReporterReplyCommentsFound: 0,
                      totalReporterReplyCommentsReturned: 0,
                    },
                    status: 'OK',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    copyright: Schema.optionalKey(Schema.String),
                    debug: Schema.optionalKey(
                      Schema.Struct({ version: Schema.optionalKey(Schema.Number) }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Struct({
                        api_timestamp: Schema.optionalKey(Schema.String),
                        callerID: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                        comments: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              approveDate: Schema.optionalKey(Schema.String),
                              commentBody: Schema.optionalKey(Schema.String),
                              commentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              commentSequence: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              commentTitle: Schema.optionalKey(Schema.String),
                              commentType: Schema.optionalKey(Schema.String),
                              createDate: Schema.optionalKey(Schema.String),
                              depth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              editorsSelection: Schema.optionalKey(Schema.Boolean),
                              parentID: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              parentUserDisplayName: Schema.optionalKey(
                                Schema.NullOr(Schema.Unknown),
                              ),
                              permID: Schema.optionalKey(Schema.String),
                              picURL: Schema.optionalKey(Schema.String),
                              recommendations: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              recommendedFlag: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              replies: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                              replyCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              reportAbuseFlag: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              sharing: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              status: Schema.optionalKey(Schema.String),
                              timespeople: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              trusted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              updateDate: Schema.optionalKey(Schema.String),
                              userDisplayName: Schema.optionalKey(Schema.String),
                              userID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              userLocation: Schema.optionalKey(Schema.String),
                              userTitle: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              userURL: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                            }),
                          ),
                        ),
                        depthLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        replyLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        sort: Schema.optionalKey(Schema.String),
                        totalCommentsFound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        totalCommentsReturned: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalEditorsSelectionFound: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalEditorsSelectionReturned: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalParentCommentsFound: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalParentCommentsReturned: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalRecommendationsFound: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalRecommendationsReturned: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalReplyCommentsFound: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalReplyCommentsReturned: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalReporterReplyCommentsFound: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalReporterReplyCommentsReturned: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                      }),
                    ),
                    status: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ 'api-key': [] }],
      summary: 'Comments by URL',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user-content/user.json',
    describeRoute({
      description: '',
      operationId: 'GET_user-content-user-json',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    copyright:
                      'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                    debug: { version: 3.1 },
                    results: {
                      api_timestamp: '1458150045',
                      comments: [
                        {
                          approveDate: '1316728099',
                          asset: {
                            'all-properties': [
                              { description: 'Not in a group', name: 'no-group', properties: [] },
                            ],
                            assetID: 3267087,
                            assetTitle: 'Cellphone Service Coming to the Subway',
                            assetURL:
                              'http://cityroom.blogs.nytimes.com/2011/09/22/cell-phone-service-on-some-subway-platforms-starts-next-week/',
                            createDate: '1316722025',
                            labels: [{ labelID: 54906, labelName: 'NYT_Blogs' }],
                            properties: {
                              'automoderation-off': { groupID: 2, taxonomyID: 199832 },
                              'comment-list-sort-approvedate-desc': {
                                groupID: 1,
                                taxonomyID: 199832,
                              },
                              'reached-max-com-on': { groupID: 3, taxonomyID: 199832 },
                            },
                            source: 'url',
                            taxonomies: [[{ name: 'blogs', taxonomyID: 70457 }]],
                            taxonomy: 'blogs/cityroom/Cellphone Service Coming to the Subway',
                            text: [],
                            updateDate: '1319743568',
                            vendorID: 'P12Rq7kT2AvJyomlFgcylQ==',
                          },
                          commentBody: 'time to Google for "cell phone signal blocker"...',
                          commentID: 4570862,
                          commentSequence: 10,
                          commentTitle: 'hardcoded comment title',
                          commentType: 'comment',
                          createDate: '1316723787',
                          editorsSelection: false,
                          labels: [],
                          parentID: null,
                          permid: 10,
                          picURL:
                            'http://pimage.timespeople.nytimes.com/2364/811/cropped-2364811.jpg?0.8428952772024576',
                          recommendations: 11,
                          replies: [],
                          replyCount: 0,
                          status: 'approved',
                          updateDate: '1316728099',
                          userDisplayName: null,
                          userID: 2364811,
                          userLocation: null,
                          userSubmittedDisplayName: 'Jim',
                          userSubmittedLocation: 'NYC',
                          userSubmittedTitle: null,
                          userSubmittedURL: null,
                          userTitle: null,
                          userURL: null,
                        },
                      ],
                      totalCommentsFound: 2,
                      totalCommentsReturned: 2,
                    },
                    status: 'OK',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    copyright: Schema.optionalKey(Schema.String),
                    debug: Schema.optionalKey(
                      Schema.Struct({ version: Schema.optionalKey(Schema.Number) }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Struct({
                        api_timestamp: Schema.optionalKey(Schema.String),
                        comments: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              approveDate: Schema.optionalKey(Schema.String),
                              asset: Schema.optionalKey(
                                Schema.Struct({
                                  'all-properties': Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Struct({
                                        description: Schema.optionalKey(Schema.String),
                                        name: Schema.optionalKey(Schema.String),
                                        properties: Schema.optionalKey(
                                          Schema.Array(Schema.Struct({})),
                                        ),
                                      }),
                                    ),
                                  ),
                                  assetID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  assetTitle: Schema.optionalKey(Schema.String),
                                  assetURL: Schema.optionalKey(Schema.String),
                                  createDate: Schema.optionalKey(Schema.String),
                                  labels: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Struct({
                                        labelID: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                        labelName: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                  ),
                                  properties: Schema.optionalKey(
                                    Schema.Struct({
                                      'automoderation-off': Schema.optionalKey(
                                        Schema.Struct({
                                          groupID: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()),
                                          ),
                                          taxonomyID: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()),
                                          ),
                                        }),
                                      ),
                                      'comment-list-sort-approvedate-desc': Schema.optionalKey(
                                        Schema.Struct({
                                          groupID: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()),
                                          ),
                                          taxonomyID: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()),
                                          ),
                                        }),
                                      ),
                                      'reached-max-com-on': Schema.optionalKey(
                                        Schema.Struct({
                                          groupID: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()),
                                          ),
                                          taxonomyID: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()),
                                          ),
                                        }),
                                      ),
                                    }),
                                  ),
                                  source: Schema.optionalKey(Schema.String),
                                  taxonomy: Schema.optionalKey(Schema.String),
                                  text: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                                  updateDate: Schema.optionalKey(Schema.String),
                                  vendorID: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              commentBody: Schema.optionalKey(Schema.String),
                              commentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              commentSequence: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              commentTitle: Schema.optionalKey(Schema.String),
                              commentType: Schema.optionalKey(Schema.String),
                              createDate: Schema.optionalKey(Schema.String),
                              editorsSelection: Schema.optionalKey(Schema.Boolean),
                              labels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              parentID: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              permid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              picURL: Schema.optionalKey(Schema.String),
                              recommendations: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              replies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              replyCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              status: Schema.optionalKey(Schema.String),
                              updateDate: Schema.optionalKey(Schema.String),
                              userDisplayName: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              userID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              userLocation: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              userSubmittedDisplayName: Schema.optionalKey(Schema.String),
                              userSubmittedLocation: Schema.optionalKey(Schema.String),
                              userSubmittedTitle: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              userSubmittedURL: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              userTitle: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                              userURL: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                            }),
                          ),
                        ),
                        totalCommentsFound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        totalCommentsReturned: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                      }),
                    ),
                    status: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ 'api-key': [] }],
      summary: 'Comments by User',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
