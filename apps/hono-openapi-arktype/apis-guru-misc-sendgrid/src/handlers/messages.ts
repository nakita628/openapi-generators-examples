import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EmailActivityResponseCommonFieldsSchema } from '../components'

export const messagesHandler = new Hono()
  .get(
    '/messages',
    describeRoute({
      description:
        'This is **BETA** functionality. You may not have access, and we reserve the right to change functionality without notice.\n\nFilter all messages to search your Email Activity. All queries need to be [URL encoded](https://meyerweb.com/eric/tools/dencoder/), and have this format:\n\n`query={query_type}="{query_content}"`\n\nencoded, this would look like this:\n\n`query=type%3D%22query_content%22`\n\nfor example:\n\nFilter by a specific email - `query=to_email%3D%22example%40example.com%22`\n\nFilter by subject line - `query=subject%3d%22A%20Great%20Subject%22`\n\n**Full list of basic query types and examples:**\n\n\n| **Filter query**    | **Unencoded Example** (put this one into the try it out query - it\'ll automatically encode it for you) | **Encoded Example** (use this one in your code)                        |\n|-----------------|----------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------|\n| msg_id          | msg_id=“filter0307p1las1-16816-5A023E36-1.0”                                                                               | msg_id%3D%22filter0307p1las1-16816-5A023E36-1.0%22           |\n| from_email      | from_email=“testing@sendgrid.net”                                                                                          | from_email%3D%22testing%40sendgrid.net%22                    |\n| subject         | subject="This is a subject test"                                                                                      | subject%22This%20is%20a%20subject%20test%22                  |\n| to_email        | to_email="example@example.com"                                                                                       | to_email%3D%22example%40example.com%22                       |\n| status          |                                                                                                                            | status%22processed%22                                        |\n| template_id     |                                                                                                                            |                                                                    |\n| asm_group_id    |                                                                                                                            |                                                                    |\n| api_key_id      |                                                                                                                            |                                                                    |\n| events          | status="processed"                                                                                                   | status%3D%22processed%22                                     |\n| originating_ip  |                                                                                                                            |                                                                    |\n| categories      |                                                                                                                            |                                                                    |\n| unique_args     |                                                                                                                            |                                                                    |\n| outbound_ip     |                                                                                                                            |                                                                    |\n| last_event_time | last_event_time=“2017-11-07T23:13:58Z”                                                                               | last_event_time%3D%E2%80%9C2017-11-07T23%3A13%3A58Z%E2%80%9D |\n| clicks          | clicks="0"                                                                                                           | clicks%3D%220%22                                             |\n\nFor information about building compound queries, and for the full query language functionality, see the [query language reference](https://docs.google.com/a/sendgrid.com/document/d/1fWoKTFNfg5UUsB6t9KuIcSo9CetKF_T0bGfWJ_gdPCs/edit?usp=sharing).\n\nComing soon, example compound queries: limit + to email + date',
      operationId: 'GET-messages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    messages: [
                      {
                        clicks_count: 0,
                        from_email: 'from@test.com',
                        last_event_time: 1495064728,
                        last_timestamp: 1495064728,
                        msg_id: 'abc123',
                        opens_count: 0,
                        status: 'processed',
                        subject: 'something profound',
                        to_email: 'to@test.com',
                      },
                      {
                        clicks_count: 200,
                        from_email: 'yeah@test.com',
                        last_event_time: 1495064793,
                        last_timestamp: 1495064793,
                        msg_id: '321befe',
                        opens_count: 500,
                        status: 'delivered',
                        subject: 'something profound',
                        to_email: 'nah@test.com',
                      },
                      {
                        clicks_count: 0,
                        from_email: 'sad@test.com',
                        last_event_time: 1495064993,
                        last_timestamp: 1495064993,
                        msg_id: '434512dfg',
                        opens_count: 0,
                        status: 'not delivered',
                        subject: 'something sad',
                        to_email: 'reject@test.com',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'messages?': type(
                    type(EmailActivityResponseCommonFieldsSchema).and(
                      type({
                        'clicks_count?': type('number.integer').describe(
                          'The number of times links in the message were clicked.',
                        ),
                        'last_event_time?': type('number.integer').describe(
                          'A timestamp of the last event received for the specific message.',
                        ),
                        'opens_count?': type('number.integer').describe(
                          'The number of times the message was opened.',
                        ),
                      }),
                    ),
                  ).array(),
                }),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [{ message: "invalid syntax: 'bad_field' is not a known field" }],
                  },
                },
              },
              schema: resolver(type({ errors: type(type({ message: 'string' })).array() })),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              examples: { response: { value: { errors: [{ message: 'too many requests' }] } } },
              schema: resolver(type({ 'errors?': type(type({ 'message?': 'string' })).array() })),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Filter all messages',
      tags: ['Query', 'Messages'],
    }),
    validator(
      'query',
      type({
        query: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 1000'),
      }),
    ),
    validator(
      'header',
      type({ 'x-query-id?': 'string', 'x-cursor?': 'string', authorization: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/download',
    describeRoute({
      description:
        'This is BETA functionality. You may not have access, and we reserve the right to change functionality without notice.\n\nThis request will kick off a backend process to generate a CSV file. Once generated, the worker will then send an email for the user download the file. The link will expire in 3 days.\n\nThe CSV fill contain the last 1 million messages. This endpoint will be rate limited to 1 request every 12 hours (rate limit may change).\n\nThis endpoint is similar to the GET Single Message endpoint - the only difference is that /download is added to indicate that this is a CSV download requests but the same query is used to determine what the CSV should contain.',
      operationId: 'POST_v3-messages-download',
      responses: {
        '202': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    message:
                      'An email will be sent to jane_doe@example.com when the CSV is ready to download.',
                    status: 'pending',
                  },
                },
              },
              schema: resolver(type({ 'message?': 'string', 'status?': "'pending'" })),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: { response: { value: { errors: [{ message: 'some error' }] } } },
              schema: resolver(type({ 'errors?': type(type({ 'message?': 'string' })).array() })),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: '', message: 'too many requests' }] } },
              },
              schema: resolver(type({ 'errors?': type(type({ 'message?': 'string' })).array() })),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              examples: { response: { value: { errors: [{ message: 'internal server error' }] } } },
              schema: resolver(type({ 'errors?': type(type({ 'message?': 'string' })).array() })),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Request CSV',
      tags: ['CSV (UI only)', 'V3'],
    }),
    validator('query', type({ 'query?': 'string' })),
    validator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/download/:download_uuid',
    describeRoute({
      description:
        '**This endpoint will return a presigned URL that can be used to download the CSV that was requested from the "Request a CSV" endpoint.**',
      operationId: 'GET_v3-messages-download-download_uuid',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    csv: 'https://s3-us-west-2.amazonaws.com/sendgrid-rts-development-queries/013c31af-7c9a-49e6-922c-d990f4aff151.csv?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Expires=3600&X-Amz-Credential=AKIAI4NOW7APZHRFYGWQ%2F20170728%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-SignedHeaders=host&X-Amz-Date=20170728T223936Z&X-Amz-Signature=5c13ede58b211799ab1a556280bd316c404eac3aef1450c47906a077166c4ab4',
                    presigned_url: 'https://example.com',
                  },
                },
              },
              schema: resolver(
                type({
                  csv: type('string')
                    .and(
                      /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
                    )
                    .narrow(
                      (data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'),
                    )
                    .describe(
                      'Returns the aws signed link to the csv file which mako UI should perform a get on to trigger the csv download for the user',
                    ),
                  'presigned_url?': type('string.url').describe(
                    'A signed link that will allow you to download the CSV file requested by the Request a CSV endpoint.',
                  ),
                }),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [{ field: '', message: 'download token is invalid or expired' }],
                  },
                },
              },
              schema: resolver(type({ 'errors?': type(type({ 'message?': 'string' })).array() })),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              examples: { response: { value: { errors: [{ message: 'internal server error' }] } } },
              schema: resolver(type({ 'errors?': type(type({ 'message?': 'string' })).array() })),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Download CSV',
      tags: ['CSV (UI only)', 'V3'],
    }),
    validator('param', type({ download_uuid: 'string.uuid' })),
    validator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:msg_id',
    describeRoute({
      description:
        'This is BETA functionality. You may not have access, and we reserve the right to change functionality without notice.\n\nGet all of the details about the specified message.',
      operationId: 'GET-v3-messages-msg_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    api_key_id: 'bUshz3LGa3coToxA2sWViYAEJJmYZJRyY9BCQY',
                    asm_group_id: 5464443,
                    categories: ['dolor', 'pie'],
                    events: [
                      {
                        attempt_num: 8,
                        bounce_type: 'soft',
                        event_name: 'unsubscribe',
                        http_user_agent: 'Mozilla/5.0 (Windows NT 5.1; rv:11.0) Gecko Firefox/11.0',
                        mx_server: 's',
                        processed: 7085461846,
                      },
                      {
                        attempt_num: 3,
                        bounce_type: 'soft',
                        event_name: 'dropped',
                        http_user_agent: 'quis re',
                        mx_server: 'laborum nisi',
                        processed: 9878933331,
                        url: 'G_3c-1HtUkN4`puC&&!u>0OiStFG.ZoRi2=j%fUVa]&re6k{hKqD-8vWE<hw-Bd>12Fb5JC6z>S@@\'cWS~w5KtuIwv$8/JDD94CXx1n5yjC_I2lQ66zDj4MXe/4bqlcqqQ7evnQWTYx5roaEYMapyuzb/USpsyalh/HcYc9PmQfF8ND_C7bXnwFQ_fb_BHMXbIV8JN28/NjZdawDJ6kSWxLykSVTHzcISGPBRfs_rt3Uc65Vzj6LDSSMN8WRs70m0tAWs/fkDvjvm_7ZeV08YZeB9j9mS9BcE089Fn5UzDlTJW9vqDF5uipjlIVrNbM7oWE/MIJcjg2vJO20jA24WHrchrEXCvKcxriviSDl3tuyDxqdqRSekpm2aH6yW7_ylXj/nWsex4jm3rKvYw1uLq3Tp7qb9edhj8B_TnwLv1yjHSkgbA5jKI4BTqxugmwVTnFf2OFCFp/ZILLkoKgfwOyIK4reUIkhCjuhkwp/cqGaFAkeCFQXPB6DLYesLZ2M3KPuBsBrs3pr3HRbTtwaOzdKtGc8e0C0VTjrJ3GwljStMPrSuQWh6/vigHRasZ4P9kFv5DPVbHWZzPvtwUw0AMByt44YH678WpbAXXy4I/IVOHmErZTbw1mJ/3vd4uI5rr2zEO_YA9qJZLJT/wmBimbOyaMtmTNYr_FhgfkKMN3_1la7RCK8CIP3p26mbuHbdJV1j/5sTIKibInM5l2BoWdEi49bPqzagsfjKpGVbg0YQ8mjrLhI92/qy0eVYi34kBGVuLzxK2FLC8vwYUrbupjUYE23Mc_6nmHYRK1HF1QmZDZG1hw96I3MPbTZqeJOWGch230qDNxOgnHRNNM52k/3c7FeuRr88RwZGpif/4FaSAbdqkUNvJ9J9qX2tJS9x5vZlgD8k4YHIXDztrnwg2VPquj/uo_2MjbWybIF/NGJM2RFAsKV1S5iOejuTV4p12KlH1p0Dt5EpxCSIl0XoWuvyLYar77f_hzqNdWAyL0FDxGfj4ma4jwqdTTLNyeZEtguYoCHTFfY/HgJkpHx/yO23G7gLhKPvD459ceffHidFh7LipTxNF0GFXhIAPrWfhv7PkPmVofBoFFlo6/rMcHQ82d5VS8i1CCyLtfuT5WH9GqrsOY7xo3lxi7BNL93/PLRdQT3SObRFRERw68V5ZFvIuEQqFOFZQ848rWPLXYDGY658dyjZALf/Ug4EROi_ehNtzPwecer_RGBHxeMnpxrPAFZEL6YXNKzm8hh3HY4Uc4fgkjge5fXsR4CeTSkS66/FOD00deDKmN7XcHEj1LGlAmd4XlV8vFpXg2VazX4OLW8z6vXn5vntNGYO6eBCEKUwupRz9nQSMeZ/Pbmjoopyt6TxQBUfPkHBdgCIhqA1zDV72ARqGlK_ao9KVjvgbB98YeiieIyogkuOa4y0E5iUEdBopzovVgtY88yLijh9ww/tl0R5rI2P2_OxguTbv_wrfEm8jRjISEIqSE9q29RB3n8PeD4hu24rcsaEuTMCqniiLN0a2OtZiKxHnbsNB660Aq3/tEo2SHZBkkIFYXBbDNE7gLfvFz9ZaC_E2oV2quyK1Id5SkNkJBVRRgROWBc_XEOXktc4vRUKxy1MQ526Xilyo8/uI67lHH1Vlr4V3GVmweT4A16KMqzmVzvRDRFLpkBv2iu3Okc1vIqkC/426aOqeUm6SXIx16d8BWVRcmqKqizxDEF3JkLFgX0ab73CZ4GdJ9YaakJO7y4adFGzzIVLcn08UZ/pwDQ9BAuwuMc2yMnKihdvmLKbnAa1ATk9jFXQ9QAEMBHZLbPNvtS3pkpk0s6fyh2ceHa9Myy3fL/oqvPmq_14KzLgPZHaOlyb3tUoQM52fv/I78TqTGyB4WYD_vkm8gYHZcCF0dFIXsiXUbAbwR90Ldk8lsgxSL6rBvjPSlQq7N66NPzUVRYr3zSISupG_66uS4rJszHwmxmmraT3/zfVKxHXFHgxUDRmnwIMfdFKm4sf/qnRRccOLExJYGcZy8u65jo4gHDvO6vnpsdf0YtVWqDBJXa95/Y/qL7EYS73_t6/2xnWra9TTO0OtQNXEQ1XXLSLt6vPw1FTlE2aYCitDgUo7DyxiwuGtvmMKUkYCo/lqXouo2TGXZFF80lrCu1vKdxBgOOerlrsKrOJawGEzL8XzXdxkOMUT8HOzHPNOvDwsxc47mvpVzXEbX5DRaioOlm2U4flTG/6bZfLqJqHNtrKwC5U5NNG6_yNOW5Jg_bLmzUosi86IXxn7i04vRXXn92JmdE70TcdujehT1n15wtiD8ld5A65IV2W1801/wr0XcDIGiUSmxFfCozUCtBTFwln0uJ0cquSDXhj7JQADhYDGyz8WhqcPE7CP9xN93EUBrWczINbA4IsfckY8CZh68/Tak5dEhw8i_3rz/8U39D/iML1G_A8TsnKQ9/_S8o89fFc7Wx/f1nXF8H6OLVbPpp5IZg7UTZ2K0bSe3iBpsmkkJpxY_6zEHTJE3LbIANwF9Ik5Tu0ZJpjck7I07xlHR8mDW9FXclSQC/qJUGL5qByf2SY2Wd24hqKGrahLfqApQuRI8_DtU/Y8kH6DDif5kD6as3sIe6VbKYnU9c1URq/npTlE72m107FXxW9zktdzbBJAxt4udMFzjt2LPcBpqrMKGkrg4BHqKXwhFTspCWyYCjxJ/eFb3fd3BB5kb9D0yl3oOjeWtbJBqsboyzdLisRBn2MCtXO2O8eo4Hkm/2uJDoRjRCyIi2GNRkH0B3EkN6Z3vG40C985bAtM8eqHABzP2QRcKCz4ICOw_Xz249bJk8qM0/m4EeIWnx2ISf9TBU6_0KZ5QJ0VPOCPXxV9jCeK5W5/RV5nd7GUUXG0btDqUAa3DzpaRHX3klMAqL73hK4AGD3ItikmxF8vnSaqtsgOCpEePERt9qcUOJJP2aR0scPAf_1TkGSrgr5VF/XLM2i7YhC_3J9fA2Qwa0dbTedY/xGayjimEkuWSWvh7P5FNOum_l7qJPnA31lQq6ixqR0NKhO328rWfijqKHF6WR/5O0MJ4WNuIXk6xBtTOA9mK7CGUgWjaF5mB72PVnDpN8G6ERO39GqO/fCO96/A1mwIPWedF6HklU8jaQ_M5EUzwCsBE3/7FW2hbcD3GCOFCiLvObjn59o6CKoYlmTop/PZw2CLzvARAr5KaLhjIuZRSKTGlmYjvSoSELuvWi/QHUV7SJ0kF_1O3b_3a88cm/z7qD3Rp6MmoQdGPSyu1lXTpoETypgOMywfsr4ycV2LQr5XaE3UrQP/RzobA4rI_I3ceCUaRASmil2rV1TUiyljhdCFt8zmi1o2NyTzSBRNGP0lXU5Qtm6dKKp7lGRC19P2oSSFrxt85vWRNo1mv8odcL/TF7/MN1Ev7gY20MqlRSBrlwg5LZ4_Az7QnBnpbU3LkTC/oVb743VFtXMW4cK/3lw6wfBJZe_8DobxT_6/gCXp6QOs/LuqmrQHMQvTS6jfbqVFnPfLjrQ01Mb_F4lr3md6m87wpc1CYd9hdzgUL/aqz68HMDCxjGauC00Rajq9wGVYcWJ3j6rIaHIPwclftjARXFDg0yH8v/L6qDgIgGwbB3eZfjOXHAMXRFNMMihseZxYkcFAzLtYr94q9XpQeK4bKi9h_rWAMwcEHnS8/MHHlySbgy8azGEA0u9xsY96MRi45Qe74kZ9xlsI1t4Yutx8/gsjIiu7vNsKEyeTwd88BMExjWNcJHOSHRff57pJBMEAtPdbMETYorvUkRyErsqprxX0W45n0RRQ85w/JCOsYaxZOAFfzO0AdLpMCguFwl01fkFOKYrQeXfNn8w0KF4XS0k/fPx02fU7fFjUoXcPH7_9xo755WL8DNIU2ne4b6DpiROe473yUfD8_zSNUI1tpxzVYNA7GvVSYt8UtqHn3/_QwuOc4VeAI6RiAG5O5bcAxzQl96Q35emNwtTT_CYqHORCmyPj6By2hT_SCLf8m_xFxxe3YzvnxDZGq3qf__pq7Tw181/GosBAJy3MotiIxcYDASbY9sV4T2V/KoGHyJ64spdkQbJOHJ216JMSKj8ii5m8gxqJ2ypL81p5hbjWtjbUgSc8M_KTLuc0Owf1R/3vr/dKbQ2pJ4XEfXhnZTBQY7ZrClnVCnd5cMe9ic/aNF0yyOSQVVOecUFkK9IYFVR8VHdVf4/Nfu3nOEskHki1_r3At1HLOMniS6qNTvhS0hfqIuBiQBsd5aB7OdfVpYy1HdIR72gMToBlpHPsE5GrVO0J9/gcyB2xcyZ3UpTom8G3V48LUkk6kcJ6l1SL5Fgzbst0z3pDA4dzBfswbC8dW57_MkswDANNd8atPrOBSU5m2z66dP/mIYQ8iq/DcmBexkARDI47VzYuw5gwy8Lvym2_B2gxBokU9_T/fHCPjlpqjTsY6SgBOz1nlDh_HcSWYAqnyrZxbEO2erVJ4WPKNzjM3KaPXGH/dZryna1E28wxCrMqLCs9aL9oVBlDMjUcEryAyRh7xwN0uWGopdpkd7Du6O9EPjAj37sHkUiVs7WL6JyexoDF_n67MICvQnJ9FK/FVrp1uMZnmr7ijkMW87moNRBkXbVc2EA_hHOHmpbVGqr6WgNtJ7bBk1LrAPT8sKtE75vbe_L9VYqBHJ/njk.WIIj-V23pwC7ZahcIL0XnDPupL7ltwEc779Ofhrk9dt_wIOFsA8XwnCjrYqH2ty.F0XdS"*;@kDYgfL4dwE/5I@>k|u0D:wGz"_8=}RJM!Ybbwd}eN=ZB*esF&(iQ%FW]_FSA:3Ze4O*6&tG-Fe**/j^a&S8zIa#6gxL2NmnNMSVGF-Bf3z08tt0ug_UfNshhs4HJh0l1o24gjAN-Uck1OvWkGQSXH0glB7CnOm0gI',
                      },
                    ],
                    from_email:
                      'LKb.pOGYIZbfxMgi7Le0K1YWym%e5pz2PiuGbwByM2tR+wRPqfoFg1__35DaWF8CDhzYJg@ZTSFDjbgdxD23oq34Lun1NUnyymoGT4G.5i1IEzQpXWAvNwx.BNckAJiBCnwEVnwBfrbMlouoOPmtTSEbdPp',
                    id: '2mMUdxV2HRfAeDiBTYs2IP',
                    msg_id: 'hznSfJ1RfKeIKS1B4mShNnkRMpdt5IXXKf',
                    originating_ip: '204.173.18.0',
                    outbound_ip: '181.40.184.87',
                    outbound_ip_type: 'dedicated',
                    status: 'delivered',
                    subject: 'culpa aute amet magna sint',
                    teammate: '9a8F0EP88wSSJeuOyXtbfc7BkK',
                    template_id: 'd674d9b7-e8e5-4e30-87be-1b3b026235fd',
                    to_email:
                      '+lOnUtHodefMsuBw.kunNalfcxRos5USSRoR@r5uEXYPP6wrQGRQ-vBg33fLY6MVkkMd-DKT8Z1iqt4qnrL23xMOZ8GWd.fyghGEFceTHIUpgwNGlwEtFHJikSaPzsnYfrJPKydPVPAlItJtqykRHZSGW',
                    unique_args: 'eu',
                  },
                },
              },
              schema: resolver(
                type(EmailActivityResponseCommonFieldsSchema).and(
                  type({
                    api_key_id: type('string')
                      .and(/^[A-Za-z0-9]+/)
                      .narrow(
                        (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe(
                        'The ID of the API Key used to authenticate the sending request for the message.',
                      ),
                    asm_group_id: type('number.integer >= 1').describe(
                      'The unsubscribe group associated with this email.',
                    ),
                    categories: type('string[]').describe(
                      'Categories users associated to the message',
                    ),
                    events: type(
                      type({
                        'attempt_num?': type('number.integer >= 1 & number.integer <= 10').describe(
                          'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
                        ),
                        bounce_type: type("'soft' | 'hard'").describe(
                          'Use to distinguish between types of bounces',
                        ),
                        event_name: type(
                          "'bounced' | 'opened' | 'clicked' | 'processed' | 'dropped' | 'delivered' | 'deferred' | 'spam_report' | 'unsubscribe' | 'group_unsubscribe' | 'group_resubscribe'",
                        ).describe('Name of event'),
                        http_user_agent: type('string').describe(
                          'Client recipient used to click or open message',
                        ),
                        mx_server: type('string').describe(
                          'The MX server that received the email. For example, mx.gmail.com',
                        ),
                        processed: type('string').describe('The date when the event was processed'),
                        'reason?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                          )
                          .describe(
                            'Explanation of what caused the message to be "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred.',
                          ),
                        'url?': type('string')
                          .and(
                            /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
                          )
                          .describe(
                            'Used with "clicked" event to indicate which url the user clicked.',
                          ),
                      }),
                    )
                      .array()
                      .describe('List of events related to email message'),
                    originating_ip: type('string.ip.v4').describe(
                      'This is the IP of the user who sent the message.',
                    ),
                    outbound_ip: type('string.ip.v4').describe(
                      'IP used to send to the remote Mail Transfer Agent.',
                    ),
                    outbound_ip_type: type("'dedicated' | 'shared'").describe(
                      'Whether or not the outbound IP is dedicated vs shared',
                    ),
                    teammate: type('string')
                      .and(/^$|^[A-Za-z0-9]+/)
                      .narrow(
                        (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                      )
                      .describe("Teammate's username"),
                    template_id: type('string').describe(
                      'The ID associated with a Twilio SendGrid email template used to format the message.',
                    ),
                    unique_args: type('string').describe(
                      'JSON hash of key-value pairs associated with the message.',
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: {
                'x-errors': [{ message: "invalid syntax: 'bad_field' is not a known field" }],
              },
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: 'message_id', message: 'not found' }] } },
              },
              schema: resolver(
                type({
                  'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array(),
                }),
              ),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              examples: { response: { value: { errors: [{ message: 'too many requests' }] } } },
              schema: resolver(type({ 'errors?': type(type({ 'message?': 'string' })).array() })),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Filter messages by message ID',
      tags: ['Query', 'Messages'],
    }),
    validator('param', type({ msg_id: 'string' })),
    validator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
