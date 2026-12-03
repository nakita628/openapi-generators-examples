import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    copyright: v.string(),
                    debug: v.partial(v.object({ version: v.number() })),
                    results: v.partial(
                      v.object({
                        api_timestamp: v.string(),
                        comments: v.array(
                          v.partial(
                            v.object({
                              approveDate: v.string(),
                              assetID: v.pipe(v.number(), v.integer()),
                              assetURL: v.string(),
                              commentBody: v.string(),
                              commentID: v.pipe(v.number(), v.integer()),
                              commentSequence: v.pipe(v.number(), v.integer()),
                              commentTitle: v.string(),
                              commentType: v.string(),
                              createDate: v.string(),
                              editorsSelection: v.pipe(v.number(), v.integer()),
                              lft: v.pipe(v.number(), v.integer()),
                              parentID: v.nullable(v.any()),
                              recommendationCount: v.pipe(v.number(), v.integer()),
                              replies: v.array(v.partial(v.object({}))),
                              replyCount: v.pipe(v.number(), v.integer()),
                              rgt: v.pipe(v.number(), v.integer()),
                              status: v.string(),
                              statusID: v.pipe(v.number(), v.integer()),
                              updateDate: v.string(),
                              userDisplayName: v.string(),
                              userID: v.pipe(v.number(), v.integer()),
                              userLocation: v.string(),
                              userTitle: v.string(),
                              userURL: v.pipe(v.number(), v.integer()),
                            }),
                          ),
                        ),
                        totalCommentsFound: v.pipe(v.number(), v.integer()),
                        totalCommentsReturned: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    status: v.string(),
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
    validator('query', v.partial(v.object({ date: v.string() }))),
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
                v.partial(
                  v.object({
                    copyright: v.string(),
                    debug: v.partial(v.object({ version: v.number() })),
                    results: v.partial(
                      v.object({
                        api_timestamp: v.string(),
                        comments: v.array(
                          v.partial(
                            v.object({
                              approveDate: v.string(),
                              asset: v.partial(
                                v.object({
                                  'all-properties': v.array(
                                    v.partial(
                                      v.object({
                                        description: v.string(),
                                        name: v.string(),
                                        properties: v.array(v.object({})),
                                      }),
                                    ),
                                  ),
                                  assetID: v.pipe(v.number(), v.integer()),
                                  assetTitle: v.string(),
                                  assetURL: v.string(),
                                  createDate: v.string(),
                                  labels: v.array(v.object({})),
                                  properties: v.partial(
                                    v.object({
                                      'automoderation-on': v.partial(
                                        v.object({
                                          groupID: v.pipe(v.number(), v.integer()),
                                          taxonomyID: v.pipe(v.number(), v.integer()),
                                        }),
                                      ),
                                      'comment-list-sort-editors': v.partial(
                                        v.object({
                                          groupID: v.pipe(v.number(), v.integer()),
                                          taxonomyID: v.pipe(v.number(), v.integer()),
                                        }),
                                      ),
                                      'reached-max-com-off': v.partial(
                                        v.object({
                                          groupID: v.pipe(v.number(), v.integer()),
                                          taxonomyID: v.pipe(v.number(), v.integer()),
                                        }),
                                      ),
                                    }),
                                  ),
                                  source: v.string(),
                                  taxonomy: v.string(),
                                  text: v.array(v.object({})),
                                  updateDate: v.string(),
                                  vendorID: v.string(),
                                }),
                              ),
                              assetID: v.pipe(v.number(), v.integer()),
                              commentBody: v.string(),
                              commentID: v.pipe(v.number(), v.integer()),
                              commentSequence: v.pipe(v.number(), v.integer()),
                              commentTitle: v.string(),
                              commentType: v.string(),
                              createDate: v.string(),
                              display_name: v.string(),
                              editorsSelection: v.pipe(v.number(), v.integer()),
                              location: v.string(),
                              parentID: v.nullable(v.any()),
                              recommendationCount: v.pipe(v.number(), v.integer()),
                              replies: v.array(v.object({})),
                              status: v.string(),
                              statusID: v.pipe(v.number(), v.integer()),
                              updateDate: v.string(),
                              userDisplayName: v.string(),
                              userID: v.pipe(v.number(), v.integer()),
                              userLocation: v.string(),
                              userTitle: v.string(),
                              userURL: v.string(),
                            }),
                          ),
                        ),
                        totalCommentsReturned: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    status: v.string(),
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
                v.partial(
                  v.object({
                    copyright: v.string(),
                    debug: v.partial(v.object({ version: v.number() })),
                    results: v.partial(
                      v.object({
                        api_timestamp: v.string(),
                        callerID: v.nullable(v.any()),
                        comments: v.array(
                          v.partial(
                            v.object({
                              approveDate: v.string(),
                              commentBody: v.string(),
                              commentID: v.pipe(v.number(), v.integer()),
                              commentSequence: v.pipe(v.number(), v.integer()),
                              commentTitle: v.string(),
                              commentType: v.string(),
                              createDate: v.string(),
                              depth: v.pipe(v.number(), v.integer()),
                              editorsSelection: v.boolean(),
                              parentID: v.nullable(v.any()),
                              parentUserDisplayName: v.nullable(v.any()),
                              permID: v.string(),
                              picURL: v.string(),
                              recommendations: v.pipe(v.number(), v.integer()),
                              recommendedFlag: v.nullable(v.any()),
                              replies: v.array(v.any()),
                              replyCount: v.pipe(v.number(), v.integer()),
                              reportAbuseFlag: v.nullable(v.any()),
                              sharing: v.pipe(v.number(), v.integer()),
                              status: v.string(),
                              timespeople: v.pipe(v.number(), v.integer()),
                              trusted: v.pipe(v.number(), v.integer()),
                              updateDate: v.string(),
                              userDisplayName: v.string(),
                              userID: v.pipe(v.number(), v.integer()),
                              userLocation: v.string(),
                              userTitle: v.nullable(v.any()),
                              userURL: v.nullable(v.any()),
                            }),
                          ),
                        ),
                        depthLimit: v.pipe(v.number(), v.integer()),
                        filter: v.nullable(v.string()),
                        page: v.pipe(v.number(), v.integer()),
                        replyLimit: v.pipe(v.number(), v.integer()),
                        sort: v.string(),
                        totalCommentsFound: v.pipe(v.number(), v.integer()),
                        totalCommentsReturned: v.pipe(v.number(), v.integer()),
                        totalEditorsSelectionFound: v.pipe(v.number(), v.integer()),
                        totalEditorsSelectionReturned: v.pipe(v.number(), v.integer()),
                        totalParentCommentsFound: v.pipe(v.number(), v.integer()),
                        totalParentCommentsReturned: v.pipe(v.number(), v.integer()),
                        totalRecommendationsFound: v.pipe(v.number(), v.integer()),
                        totalRecommendationsReturned: v.pipe(v.number(), v.integer()),
                        totalReplyCommentsFound: v.pipe(v.number(), v.integer()),
                        totalReplyCommentsReturned: v.pipe(v.number(), v.integer()),
                        totalReporterReplyCommentsFound: v.pipe(v.number(), v.integer()),
                        totalReporterReplyCommentsReturned: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    status: v.string(),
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
    validator('query', v.partial(v.object({ url: v.string() }))),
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
                v.partial(
                  v.object({
                    copyright: v.string(),
                    debug: v.partial(v.object({ version: v.number() })),
                    results: v.partial(
                      v.object({
                        api_timestamp: v.string(),
                        comments: v.array(
                          v.partial(
                            v.object({
                              approveDate: v.string(),
                              asset: v.partial(
                                v.object({
                                  'all-properties': v.array(
                                    v.partial(
                                      v.object({
                                        description: v.string(),
                                        name: v.string(),
                                        properties: v.array(v.object({})),
                                      }),
                                    ),
                                  ),
                                  assetID: v.pipe(v.number(), v.integer()),
                                  assetTitle: v.string(),
                                  assetURL: v.string(),
                                  createDate: v.string(),
                                  labels: v.array(
                                    v.partial(
                                      v.object({
                                        labelID: v.pipe(v.number(), v.integer()),
                                        labelName: v.string(),
                                      }),
                                    ),
                                  ),
                                  properties: v.partial(
                                    v.object({
                                      'automoderation-off': v.partial(
                                        v.object({
                                          groupID: v.pipe(v.number(), v.integer()),
                                          taxonomyID: v.pipe(v.number(), v.integer()),
                                        }),
                                      ),
                                      'comment-list-sort-approvedate-desc': v.partial(
                                        v.object({
                                          groupID: v.pipe(v.number(), v.integer()),
                                          taxonomyID: v.pipe(v.number(), v.integer()),
                                        }),
                                      ),
                                      'reached-max-com-on': v.partial(
                                        v.object({
                                          groupID: v.pipe(v.number(), v.integer()),
                                          taxonomyID: v.pipe(v.number(), v.integer()),
                                        }),
                                      ),
                                    }),
                                  ),
                                  source: v.string(),
                                  taxonomy: v.string(),
                                  text: v.array(v.object({})),
                                  updateDate: v.string(),
                                  vendorID: v.string(),
                                }),
                              ),
                              commentBody: v.string(),
                              commentID: v.pipe(v.number(), v.integer()),
                              commentSequence: v.pipe(v.number(), v.integer()),
                              commentTitle: v.string(),
                              commentType: v.string(),
                              createDate: v.string(),
                              editorsSelection: v.boolean(),
                              labels: v.array(v.object({})),
                              parentID: v.nullable(v.any()),
                              permid: v.pipe(v.number(), v.integer()),
                              picURL: v.string(),
                              recommendations: v.pipe(v.number(), v.integer()),
                              replies: v.array(v.object({})),
                              replyCount: v.pipe(v.number(), v.integer()),
                              status: v.string(),
                              updateDate: v.string(),
                              userDisplayName: v.nullable(v.any()),
                              userID: v.pipe(v.number(), v.integer()),
                              userLocation: v.nullable(v.any()),
                              userSubmittedDisplayName: v.string(),
                              userSubmittedLocation: v.string(),
                              userSubmittedTitle: v.nullable(v.any()),
                              userSubmittedURL: v.nullable(v.any()),
                              userTitle: v.nullable(v.any()),
                              userURL: v.nullable(v.any()),
                            }),
                          ),
                        ),
                        totalCommentsFound: v.pipe(v.number(), v.integer()),
                        totalCommentsReturned: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    status: v.string(),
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
      v.partial(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
