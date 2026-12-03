import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'copyright?': 'string',
                  'debug?': type({ 'version?': 'number' }),
                  'results?': type({
                    'api_timestamp?': 'string',
                    'comments?': type(
                      type({
                        'approveDate?': 'string',
                        'assetID?': 'number.integer',
                        'assetURL?': 'string',
                        'commentBody?': 'string',
                        'commentID?': 'number.integer',
                        'commentSequence?': 'number.integer',
                        'commentTitle?': 'string',
                        'commentType?': 'string',
                        'createDate?': 'string',
                        'editorsSelection?': 'number.integer',
                        'lft?': 'number.integer',
                        'parentID?': 'unknown | null',
                        'recommendationCount?': 'number.integer',
                        'replies?': type(type({})).array(),
                        'replyCount?': 'number.integer',
                        'rgt?': 'number.integer',
                        'status?': 'string',
                        'statusID?': 'number.integer',
                        'updateDate?': 'string',
                        'userDisplayName?': 'string',
                        'userID?': 'number.integer',
                        'userLocation?': 'string',
                        'userTitle?': 'string',
                        'userURL?': 'number.integer',
                      }),
                    ).array(),
                    'totalCommentsFound?': 'number.integer',
                    'totalCommentsReturned?': 'number.integer',
                  }),
                  'status?': 'string',
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ 'api-key': [] }],
      summary: 'Comments by Date',
    }),
    validator('query', type({ 'date?': 'string' })),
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
                type({
                  'copyright?': 'string',
                  'debug?': type({ 'version?': 'number' }),
                  'results?': type({
                    'api_timestamp?': 'string',
                    'comments?': type(
                      type({
                        'approveDate?': 'string',
                        'asset?': type({
                          'all-properties?': type(
                            type({
                              'description?': 'string',
                              'name?': 'string',
                              'properties?': type(type({})).array(),
                            }),
                          ).array(),
                          'assetID?': 'number.integer',
                          'assetTitle?': 'string',
                          'assetURL?': 'string',
                          'createDate?': 'string',
                          'labels?': type(type({})).array(),
                          'properties?': type({
                            'automoderation-on?': type({
                              'groupID?': 'number.integer',
                              'taxonomyID?': 'number.integer',
                            }),
                            'comment-list-sort-editors?': type({
                              'groupID?': 'number.integer',
                              'taxonomyID?': 'number.integer',
                            }),
                            'reached-max-com-off?': type({
                              'groupID?': 'number.integer',
                              'taxonomyID?': 'number.integer',
                            }),
                          }),
                          'source?': 'string',
                          'taxonomy?': 'string',
                          'text?': type(type({})).array(),
                          'updateDate?': 'string',
                          'vendorID?': 'string',
                        }),
                        'assetID?': 'number.integer',
                        'commentBody?': 'string',
                        'commentID?': 'number.integer',
                        'commentSequence?': 'number.integer',
                        'commentTitle?': 'string',
                        'commentType?': 'string',
                        'createDate?': 'string',
                        'display_name?': 'string',
                        'editorsSelection?': 'number.integer',
                        'location?': 'string',
                        'parentID?': 'unknown | null',
                        'recommendationCount?': 'number.integer',
                        'replies?': type(type({})).array(),
                        'status?': 'string',
                        'statusID?': 'number.integer',
                        'updateDate?': 'string',
                        'userDisplayName?': 'string',
                        'userID?': 'number.integer',
                        'userLocation?': 'string',
                        'userTitle?': 'string',
                        'userURL?': 'string',
                      }),
                    ).array(),
                    'totalCommentsReturned?': 'number.integer',
                  }),
                  'status?': 'string',
                }),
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
                type({
                  'copyright?': 'string',
                  'debug?': type({ 'version?': 'number' }),
                  'results?': type({
                    'api_timestamp?': 'string',
                    'callerID?': 'unknown | null',
                    'comments?': type(
                      type({
                        'approveDate?': 'string',
                        'commentBody?': 'string',
                        'commentID?': 'number.integer',
                        'commentSequence?': 'number.integer',
                        'commentTitle?': 'string',
                        'commentType?': 'string',
                        'createDate?': 'string',
                        'depth?': 'number.integer',
                        'editorsSelection?': 'boolean',
                        'parentID?': 'unknown | null',
                        'parentUserDisplayName?': 'unknown | null',
                        'permID?': 'string',
                        'picURL?': 'string',
                        'recommendations?': 'number.integer',
                        'recommendedFlag?': 'unknown | null',
                        'replies?': 'unknown[]',
                        'replyCount?': 'number.integer',
                        'reportAbuseFlag?': 'unknown | null',
                        'sharing?': 'number.integer',
                        'status?': 'string',
                        'timespeople?': 'number.integer',
                        'trusted?': 'number.integer',
                        'updateDate?': 'string',
                        'userDisplayName?': 'string',
                        'userID?': 'number.integer',
                        'userLocation?': 'string',
                        'userTitle?': 'unknown | null',
                        'userURL?': 'unknown | null',
                      }),
                    ).array(),
                    'depthLimit?': 'number.integer',
                    'filter?': 'string | null',
                    'page?': 'number.integer',
                    'replyLimit?': 'number.integer',
                    'sort?': 'string',
                    'totalCommentsFound?': 'number.integer',
                    'totalCommentsReturned?': 'number.integer',
                    'totalEditorsSelectionFound?': 'number.integer',
                    'totalEditorsSelectionReturned?': 'number.integer',
                    'totalParentCommentsFound?': 'number.integer',
                    'totalParentCommentsReturned?': 'number.integer',
                    'totalRecommendationsFound?': 'number.integer',
                    'totalRecommendationsReturned?': 'number.integer',
                    'totalReplyCommentsFound?': 'number.integer',
                    'totalReplyCommentsReturned?': 'number.integer',
                    'totalReporterReplyCommentsFound?': 'number.integer',
                    'totalReporterReplyCommentsReturned?': 'number.integer',
                  }),
                  'status?': 'string',
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ 'api-key': [] }],
      summary: 'Comments by URL',
    }),
    validator('query', type({ 'url?': 'string' })),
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
                type({
                  'copyright?': 'string',
                  'debug?': type({ 'version?': 'number' }),
                  'results?': type({
                    'api_timestamp?': 'string',
                    'comments?': type(
                      type({
                        'approveDate?': 'string',
                        'asset?': type({
                          'all-properties?': type(
                            type({
                              'description?': 'string',
                              'name?': 'string',
                              'properties?': type(type({})).array(),
                            }),
                          ).array(),
                          'assetID?': 'number.integer',
                          'assetTitle?': 'string',
                          'assetURL?': 'string',
                          'createDate?': 'string',
                          'labels?': type(
                            type({ 'labelID?': 'number.integer', 'labelName?': 'string' }),
                          ).array(),
                          'properties?': type({
                            'automoderation-off?': type({
                              'groupID?': 'number.integer',
                              'taxonomyID?': 'number.integer',
                            }),
                            'comment-list-sort-approvedate-desc?': type({
                              'groupID?': 'number.integer',
                              'taxonomyID?': 'number.integer',
                            }),
                            'reached-max-com-on?': type({
                              'groupID?': 'number.integer',
                              'taxonomyID?': 'number.integer',
                            }),
                          }),
                          'source?': 'string',
                          'taxonomy?': 'string',
                          'text?': type(type({})).array(),
                          'updateDate?': 'string',
                          'vendorID?': 'string',
                        }),
                        'commentBody?': 'string',
                        'commentID?': 'number.integer',
                        'commentSequence?': 'number.integer',
                        'commentTitle?': 'string',
                        'commentType?': 'string',
                        'createDate?': 'string',
                        'editorsSelection?': 'boolean',
                        'labels?': type(type({})).array(),
                        'parentID?': 'unknown | null',
                        'permid?': 'number.integer',
                        'picURL?': 'string',
                        'recommendations?': 'number.integer',
                        'replies?': type(type({})).array(),
                        'replyCount?': 'number.integer',
                        'status?': 'string',
                        'updateDate?': 'string',
                        'userDisplayName?': 'unknown | null',
                        'userID?': 'number.integer',
                        'userLocation?': 'unknown | null',
                        'userSubmittedDisplayName?': 'string',
                        'userSubmittedLocation?': 'string',
                        'userSubmittedTitle?': 'unknown | null',
                        'userSubmittedURL?': 'unknown | null',
                        'userTitle?': 'unknown | null',
                        'userURL?': 'unknown | null',
                      }),
                    ).array(),
                    'totalCommentsFound?': 'number.integer',
                    'totalCommentsReturned?': 'number.integer',
                  }),
                  'status?': 'string',
                }),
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
      type({
        'userID?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
