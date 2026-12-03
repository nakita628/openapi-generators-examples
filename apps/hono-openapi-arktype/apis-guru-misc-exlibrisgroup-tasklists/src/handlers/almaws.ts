import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const almawsHandler = new Hono()
  .get(
    '/almaws/v1/task-lists/printouts',
    describeRoute({
      description: 'This API returns a list of Printouts.',
      operationId: 'get/almaws/v1/task-lists/printouts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'printout?': type(
                    type({
                      'date?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The time that the letter has been send to the Printout Queue.'),
                      'id?': type('string').describe('The printout id.'),
                      'letter?': type('string').describe('Letter Html body.'),
                      'link?': 'string',
                      'printer?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                        'The printer.',
                      ),
                      'printout?': type('string').describe('The printout name.'),
                      'size?': type('string').describe('The size of the letter.'),
                      'source?': type('string').describe('The user who printed the letter.'),
                      'status?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                        'Status of the printout (Pending/Printed/Canceled).',
                      ),
                    }).describe('Printout Object.'),
                  )
                    .array()
                    .describe('printout object.'),
                  'total_record_count?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('The total number of printouts.'),
                }).describe('A list of printouts.'),
              ),
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1printouts/get/responses/200/content/application~1json/schema',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_printouts.xsd. See [here](/alma/apis/docs/xsd/rest_printouts.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': { description: "Bad Request\n\n401666|40166410 - 'Invalid parameter.'" },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve Printouts',
      tags: ['Printouts'],
    }),
    validator(
      'query',
      type({
        'letter?': 'string',
        'status?': 'string',
        'printer_id?': 'string',
        'printout_id?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/printouts',
    describeRoute({
      description:
        'This API performs an action on printouts: mark as printed or canceled. 10,000 records can be handled in one requests. Only printouts which were updated will be returned.',
      operationId: 'post/almaws/v1/task-lists/printouts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1printouts/get/responses/200/content/application~1json/schema',
              },
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1printouts/get/responses/200/content/application~1json/schema',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_printouts.xsd. See [here](/alma/apis/docs/xsd/rest_printouts.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': { description: "Bad Request\n\n401666|40166410 - 'Invalid parameter.'" },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Act on Printouts',
      tags: ['Printouts'],
    }),
    validator(
      'query',
      type({
        'letter?': 'string',
        'status?': 'string',
        'printer_id?': 'string',
        'printout_id?': 'string',
        op: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/printouts/:printout_id',
    describeRoute({
      description: 'This Web service returns a Printout given a Printout ID.',
      operationId: 'get/almaws/v1/task-lists/printouts/{printout_id}',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1printouts/get/responses/200/content/application~1json/schema/properties/printout/items',
              },
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1printouts/get/responses/200/content/application~1json/schema/properties/printout/items',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_printout.xsd. See [here](/alma/apis/docs/xsd/rest_printout.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': { description: "Bad Request\n\n402896 - 'Invalid printout ID.'" },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve a Printout',
      tags: ['Printouts'],
    }),
    validator('param', type({ printout_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/printouts/:printout_id',
    describeRoute({
      description: 'This API operates on an printout. given a Printout ID.',
      operationId: 'post/almaws/v1/task-lists/printouts/{printout_id}',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1printouts/get/responses/200/content/application~1json/schema/properties/printout/items',
              },
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1printouts/get/responses/200/content/application~1json/schema/properties/printout/items',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_printout.xsd. See [here](/alma/apis/docs/xsd/rest_printout.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': {
          description:
            "Bad Request\n\n402896 - 'Invalid printout ID.'\n\n40166410 - 'Invalid parameter.'\n\n40166412 - 'Failed to perform action.'",
        },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Printout Service',
      tags: ['Printouts'],
    }),
    validator('param', type({ printout_id: 'string' })),
    validator('query', type({ op: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/requested-resources',
    describeRoute({
      description:
        'This API returns a list of requested resources to be picked from the shelf in Alma',
      operationId: 'get/almaws/v1/task-lists/requested-resources',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'requested_resource?': type(
                    type({
                      'location?': type({
                        'call_number?': type('string').describe('Call number of the item.'),
                        'copy?': type(
                          type({
                            'alternative_call_number?': type('string').describe(
                              'Alternative call number.',
                            ),
                            'barcode?': type('string').describe("The item's barcode."),
                            'base_status?': type({
                              'desc?': 'string',
                              'value?': 'string',
                            }).describe(''),
                            'link?': 'string',
                            'pid?': type('string').describe("The resource's pid."),
                            'storage_location_id?': type('string').describe(
                              "The item's storage location id.",
                            ),
                          }).describe('Specific copy of resource in a specific location.'),
                        )
                          .array()
                          .describe('Copies of resource in a specific location.'),
                        'holding_id?': type({ 'link?': 'string', 'value?': 'string' }).describe(
                          'Holding pid, a unique holding id that the resource is associated with.',
                        ),
                        'library?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                          'Library of the requested resource. See [Get libraries API](https://developers.exlibrisgroup.com/alma/apis/conf/GET/gwPcGly021p29HpB7XTI4Dp4I8TKv6CAxBlD4LyRaVE=/37088dc9-c685-4641-bc7f-60b5ca7cabed).',
                        ),
                        'shelving_location?': type('string').describe('The location.'),
                      }).describe('Location of the requested resource.'),
                      'request?': type(
                        type({
                          'comment?': type('string').describe('The related note of the request.'),
                          'destination?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                            'The destination will be a library in most cases. However, it may at times be: A circulation desk (when the pickup location is a reading room) A Home/Office code, where the request is for personal delivery A Work Order department',
                          ),
                          'id?': type('string').describe('The identifier of the request in Alma.'),
                          'link?': 'string',
                          'printed?': type('boolean').describe(
                            'Indication whether the request is printed.',
                          ),
                          'reported?': type('boolean').describe(
                            'Indication whether the request is reported.',
                          ),
                          'request_date?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ).describe('Deprecated - use request_time instead. The request date.'),
                          'request_sub_type?': type({
                            'desc?': 'string',
                            'value?': 'string',
                          }).describe('The sub type of the request.'),
                          'request_time?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe(
                            'The creation date and exact time of the request. Output parameter.',
                          ),
                          request_type: type(
                            "'BOOKING' | 'DIGITIZATION' | 'HOLD' | 'MOVE' | 'WORK_ORDER'",
                          ).describe(''),
                          'requester?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                            'A description of the requester.',
                          ),
                        }).describe('Request object.'),
                      )
                        .array()
                        .describe('Requests for resource.'),
                      'resource_metadata?': type({
                        'author?': type('string').describe(
                          'An entity primarily responsible for making the resource.',
                        ),
                        'isbn?': type('string').describe('ISBN'),
                        'issn?': type('string').describe('ISSN'),
                        'mms_id?': type({ 'link?': 'string', 'value?': 'string' }).describe(
                          'The MMS id of the resource. See [GET BIB API](https://developers.exlibrisgroup.com/alma/apis/bibs/GET/gwPcGly021om4RTvtjbPleCklCGxeYAf3JPdiJpJhUA=/af2fb69d-64f4-42bc-bb05-d8a0ae56936e).',
                        ),
                        'publication_place?': type('string').describe('Place of publication.'),
                        'publication_year?': type('string').describe(
                          'The year associated with the publication of the resource.',
                        ),
                        'publisher?': type('string').describe(
                          'An entity responsible for making the resource available.',
                        ),
                        'title?': type('string').describe('The resource title.'),
                      }).describe('Metadata about the requested resource.'),
                    }).describe('Requested resource to be picked from the shelf.'),
                  )
                    .array()
                    .describe('Requested resource object.'),
                  'total_record_count?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('The total number of requested resources.'),
                }).describe('A list of requested resources.'),
              ),
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1requested-resources/get/responses/200/content/application~1json/schema',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_requested_resources.xsd. See [here](/alma/apis/docs/xsd/rest_requested_resources.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': {
          description:
            "Bad Request\n\n402119 - 'General error.'\n\n401664 - 'Mandatory field is missing: X.'\n\n40166414 - 'The parameter 'X' is mandatory. Valid options are: Y.'",
        },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Requested Resources',
      tags: ['Requested Resources'],
    }),
    validator(
      'query',
      type({
        library: 'string',
        circ_desk: 'string',
        'location?': 'string',
        'order_by?': 'string',
        'direction?': 'string',
        'pickup_inst?': 'string',
        'reported?': 'string',
        'printed?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/requested-resources',
    describeRoute({
      description:
        'This API performs an action on requested resources that are on the shelf in Alma',
      operationId: 'post/almaws/v1/task-lists/requested-resources',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1requested-resources/get/responses/200/content/application~1json/schema',
              },
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1requested-resources/get/responses/200/content/application~1json/schema',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_requested_resources.xsd. See [here](/alma/apis/docs/xsd/rest_requested_resources.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': {
          description:
            "Bad Request\n\n402119 - 'General error.'\n\n401664 - 'Mandatory field is missing: X.'\n\n40166414 - 'The parameter 'X' is mandatory. Valid options are: Y.'",
        },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Act on Requested Resources',
      tags: ['Requested Resources'],
    }),
    validator(
      'query',
      type({
        'library?': 'string',
        'circ_desk?': 'string',
        'op?': 'string',
        'location?': 'string',
        'pickup_inst?': 'string',
        'reported?': 'string',
        'printed?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/rs/lending-requests',
    describeRoute({
      description: 'This API returns a list of lending requests in Alma',
      operationId: 'get/almaws/v1/task-lists/rs/lending-requests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'total_record_count?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('The total number of resource sharing requests in the given list.'),
                  'user_resource_sharing_request?': type(
                    type({
                      'additional_barcode?': type('string[]').describe(
                        'List of additional barcodes. Note that the first one appears in the main barcode field.',
                      ),
                      'additional_person_name?': type('string').describe(
                        'The name of an additional contact.',
                      ),
                      'agree_to_copyright_terms?': type('boolean').describe(
                        'Indication whether the requester has agreed to the copyright terms. Mandatory for borrowing requests. Currently not relevant for lending requests.',
                      ),
                      'allow_other_formats?': type('boolean').describe(
                        'Indication whether other formats besides the value in format field are acceptable. Default is false.',
                      ),
                      'author?': type('string').describe('Author of the requested resource.'),
                      'author_initials?': type('string').describe(
                        'Author initials of the requested resource.',
                      ),
                      'barcode?': type('string').describe('Barcode of the requested resource.'),
                      'bib_note?': type('string').describe('The note of the bibliographic record.'),
                      'call_number?': type('string').describe(
                        'The call number of the book. Indicates the library shelf on which the books are located.',
                      ),
                      'chapter?': type('string').describe(
                        'The chapter number in the journal that contains the article.',
                      ),
                      'chapter_author?': type('string').describe(
                        'For a book chapter, the author of this chapter.',
                      ),
                      'chapter_title?': type('string').describe(
                        'For a book chapter, the title of this chapter.',
                      ),
                      'citation_type?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                        "Type of the requested resource. For example, book or article. Mandatory for borrowing requests. Mandatory when creating a lending request unless mms_id is supplied. For borrowing requests, possible codes are listed in 'PhysicalReadingListCitationTypes' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API): BK / CR. For lending requests, possible codes are listed in PR_CitationType [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API): BOOK / JOURNAL.",
                      ),
                      'copyright_status?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                        "The copyright status of the request. Relevant if requested format is Digital, and 'rs_borrower_copyright_management' in customer parameters is true. Possible options are listed in 'ResourceSharingCopyrightsStatus' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API), default is generated per request. Relevant for GET, POST and PUT of borrowing requests, and GET of lending requests.",
                      ),
                      'created_date?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('The request creation date.'),
                      'created_time?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The request creation time.'),
                      'doi?': type('string').describe('The doi of the requested resource.'),
                      'edition?': type('string').describe('The edition of the requested resource.'),
                      'editor?': type('string').describe(
                        'The editor of the book (typically used for books where chapters have different authors).',
                      ),
                      'end_page?': type('string').describe(
                        'The end page of the requested resource.',
                      ),
                      'external_id?': type('string').describe(
                        'External identifier of the resource sharing request. Mandatory when creating a lending request.',
                      ),
                      'format?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                        'Format of the resource requested. For example, physical or digital. Mandatory. Possible codes are listed in RequestFormats [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).',
                      ),
                      'fund?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                        'The code of the fund. Not relevant for lending requests.',
                      ),
                      'has_active_notes?': type('boolean').describe(
                        'Indication whether the request has active notes. Output parameter.',
                      ),
                      'isbn?': type('string').describe('ISBN of the requested resource.'),
                      'issn?': type('string').describe('ISSN of the requested resource.'),
                      'issue?': type('string').describe('The issue of the requested resource.'),
                      'journal_title?': type('string').describe(
                        'The title of the journal. Relevant when an article is requested.',
                      ),
                      'last_interest_date?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('Last date the request is needed. Optional.'),
                      'last_modified_date?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('Date by which the last change to the request was made.'),
                      'last_modified_time?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Time by which the last change to the request was made.'),
                      'lcc_number?': type('string').describe(
                        'The library of congress number of the book.',
                      ),
                      'level_of_service?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                        "The code of the resource sharing request Level of Service. Possible options are listed in 'LevelOfService' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API), default is generated per request.",
                      ),
                      'lost_damaged_fee?':
                        Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                      'maximum_fee?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe(
                          'Maximum fee the user is willing to pay for the request. Currently not relevant for lending requests.',
                        ),
                      'mms_id?': type('string').describe(
                        'MMS ID of the requested resource. Borrowing request: this is relevant after physical material has arrived. Lending request: if supplied when creating a request, the request will be attached to this bib record. See [GET BIB API](https://developers.exlibrisgroup.com/alma/apis/bibs/GET/gwPcGly021om4RTvtjbPleCklCGxeYAf3JPdiJpJhUA=/af2fb69d-64f4-42bc-bb05-d8a0ae56936e).',
                      ),
                      'need_patron_info?': type('boolean').describe(
                        'Indication whether patron information is needed. Not relevant for lending requests.',
                      ),
                      'note?': type('string').describe('General note.'),
                      'oclc_number?': type('string').describe('The oclc number of the book.'),
                      'other_standard_id?': type('string').describe(
                        'The other standard id of the requested resource.',
                      ),
                      'owner?': type('string').describe(
                        'The resource sharing library code. See [Get libraries API](https://developers.exlibrisgroup.com/alma/apis/conf/GET/gwPcGly021p29HpB7XTI4Dp4I8TKv6CAxBlD4LyRaVE=/37088dc9-c685-4641-bc7f-60b5ca7cabed). Borrowing request: Optional. Used only when there are more than one resource sharing library defined for the user. Lending request: Mandatory.',
                      ),
                      'pages?': type('string').describe(
                        'The relevant pages of the requested resource.',
                      ),
                      'part?': type('string').describe('The part of the requested resource.'),
                      'partner?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                        'The code of the partner related to this request. See [Get partners API](https://developers.exlibrisgroup.com/alma/apis/partners/GET/gwPcGly021piAVNPLaef7suP1zfa6Lui/8883ef41-c3b8-4792-9ff8-cb6b729d6e07). Mandatory when creating a lending request.',
                      ),
                      'pickup_location?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                        'The pickup library code where the resource will be delivered. Relevant and mandatory for physical format delivery Borrowing request. Optional for digital format. Not relevant for lending requests.',
                      ),
                      'pickup_location_type?': type('string').describe(
                        'The pickup location type. The pickup location type. Possible values are: LIBRARY, CIRCULATION_DESK.',
                      ),
                      'place_of_publication?': type('string').describe(
                        'The publication place of the requested resource.',
                      ),
                      'pmid?': type('string').describe('The pmid of the requested resource.'),
                      'preferred_send_method?': type({
                        'desc?': 'string',
                        'value?': 'string',
                      }).describe(
                        "Preferred send method. Possible options are listed in 'ResourceSharingRequestSendMethod' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Currently not relevant for lending requests.",
                      ),
                      'printed?': type('boolean').describe(
                        'Indication whether the request is printed. Output parameter. Relevant for lending requests.',
                      ),
                      'publisher?': type('string').describe('Publisher of the requested resource.'),
                      'reading_room?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                        'The code of the reading room where the item will be picked up. Mandatory when for_reading_room_only is true. Not relevant for lending requests.',
                      ),
                      'receive_cost?':
                        Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                      'remote_record_id?': type('string').describe(
                        'The remote record id of the requested resource.',
                      ),
                      'reported?': type('boolean').describe(
                        'Indication whether the request is reported. Output parameter. Relevant for lending requests.',
                      ),
                      'request_cost?':
                        Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                      'request_id?': type('string').describe(
                        'Internal identifier of the resource sharing request in Alma, generated by Alma. Should be used in subsequent queries regarding the request.',
                      ),
                      'requested_language?': type({
                        'desc?': 'string',
                        'value?': 'string',
                      }).describe(
                        'The requested language for the resource sharing request. Possible codes are the enabled fields in ResourceSharingLanguages [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Default is null.',
                      ),
                      'requested_media?': type('string').describe(
                        "A description of the requested media. possible values are 1-7 (codes from request media code table), and the codes from 'AdditionalRequestedMedia' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). The valid values are according to the Requested media definition mapping table.",
                      ),
                      'requester?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                        'The primary identifier and full name of the requesting user. Relevant for borrowing requests. Not relevant for lending requests.',
                      ),
                      'rs_note?': type(
                        type({
                          'content?': type('string').describe("The note's text. Mandatory."),
                          'created_by?': type('string').describe('The creator of the note.'),
                          'created_date?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ).describe('The creation date of the note. Default is the current date.'),
                        }).describe('Specific related note.'),
                      )
                        .array()
                        .describe('List of related notes that appear in the Notes tab in the UI..'),
                      'series_title_number?': type('string').describe(
                        'The series title number of the requested resource.',
                      ),
                      'shipping_cost?': type({
                        currency: type({ 'desc?': 'string', 'value?': 'string' }).describe(
                          "The currency. Possible values are listed in 'Currency_CT' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).",
                        ),
                        sum: type('number').describe('The total sum.'),
                      }).describe(''),
                      'source?': type('string').describe('The source of the requested resource.'),
                      'specific_edition?': type('boolean').describe(
                        'Indication whether edition is used in ISO Protocol and in Locate process. Default is true. Relevant when a book is requested.',
                      ),
                      'start_page?': type('string').describe(
                        'The relevant start page of the requested resource.',
                      ),
                      'status?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                        'The resource sharing request status. Borrowing request: Possible codes are listed in MandatoryBorrowingWorkflowSteps or OptionalBorrowingWorkflowSteps [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Lending request: Possible codes are listed in MandatoryLendingWorkflowSteps or OptionalLendingWorkflowSteps [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).',
                      ),
                      'supplied_format?': type({ 'desc?': 'string', 'value?': 'string' }).describe(
                        'Format of the supplied item. For example, physical or digital. Possible codes are listed in RequestFormats [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Relevant only after the request is supplied.',
                      ),
                      'text_email?': type('string').describe(
                        "Borrowing request: In use with alternative_address only. In use when sending in digital format. Lending request: Requester's Email.",
                      ),
                      'text_postal_1?': type('string').describe(
                        'In use with alternative_address only. Not relevant for lending requests.',
                      ),
                      'text_postal_2?': type('string').describe(
                        'In use with alternative_address only. Not relevant for lending requests.',
                      ),
                      'text_postal_3?': type('string').describe(
                        'In use with alternative_address only. Not relevant for lending requests.',
                      ),
                      'text_postal_4?': type('string').describe(
                        'In use with alternative_address only. Not relevant for lending requests.',
                      ),
                      'title?': type('string').describe(
                        'Title of the requested resource. Mandatory unless mms_id is supplied.',
                      ),
                      'use_alternative_address?': type('boolean').describe(
                        'An indication of whether the delivery should be to an alternative address. Default is false. Not relevant for lending requests.',
                      ),
                      'user_request?': type({ 'link?': 'string', 'value?': 'string' }).describe(
                        "The request linked to the resource sharing request. Borrowing requests: this is the related user request. Lending requests: this is the move/digitization request (if exists). See [GET user's request API](https://developers.exlibrisgroup.com/alma/apis/users/GET/gwPcGly021r0XQMGAttqcPPFoLNxBoEZbQsUC/MWTX7aNWi0EYKYFUfYyI8KvpG73JPdiJpJhUA=/0aa8d36f-53d6-48ff-8996-485b90b103e4).",
                      ),
                      'volume?': type('string').describe(
                        'The volume number of the journal that contains the article.',
                      ),
                      'willing_to_pay?': type('boolean').describe(
                        'Indication whether patron is willing to pay. Currently not relevant for lending requests.',
                      ),
                      'year?': type('string').describe(
                        'Publication date of the requested resource.',
                      ),
                    }).describe('Resource sharing request Object.'),
                  )
                    .array()
                    .describe('UserResourceSharingRequest object.'),
                }).describe('A list of resource sharing requests.'),
              ),
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1rs~1lending-requests/get/responses/200/content/application~1json/schema',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_user_resource_sharing_requests.xsd. See [here](/alma/apis/docs/xsd/rest_user_resource_sharing_requests.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': {
          description:
            "Bad Request\n\n402119 - 'General error.'\n\n401664 - 'Mandatory field is missing: X.'\n\n40166414 - 'The parameter 'X' is mandatory. Valid options are: Y.'",
        },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Lending Requests',
      tags: ['Lending Requests'],
    }),
    validator(
      'query',
      type({
        'library?': 'string',
        'status?': 'string',
        'printed?': 'string',
        'reported?': 'string',
        'partner?': 'string',
        'requested_format?': 'string',
        'supplied_format?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/rs/lending-requests',
    describeRoute({
      description:
        'This API preforms the requested action on a list (specified by given filters) of lending requests in Alma',
      operationId: 'post/almaws/v1/task-lists/rs/lending-requests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1rs~1lending-requests/get/responses/200/content/application~1json/schema/properties/user_resource_sharing_request/items',
              },
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1rs~1lending-requests/get/responses/200/content/application~1json/schema/properties/user_resource_sharing_request/items',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_user_resource_sharing_request.xsd. See [here](/alma/apis/docs/xsd/rest_user_resource_sharing_request.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': {
          description:
            "Bad Request\n\n402119 - 'General error.'\n\n401666 - 'X parameter is not valid.'\n\n401664 - 'Mandatory field is missing: X.'\n\n40166414 - 'The parameter 'X' is mandatory. Valid options are: Y.'",
        },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Act on Lending Requests',
      tags: ['Lending Requests'],
    }),
    validator(
      'query',
      type({
        'library?': 'string',
        'op?': 'string',
        'status?': 'string',
        'printed?': 'string',
        'reported?': 'string',
        'partner?': 'string',
        'requested_format?': 'string',
        'supplied_format?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/test',
    describeRoute({
      description:
        'This API is used to test if the API key was configured correctly.It returns a short XML (no schema available - the output is subject to changes) with the following structure:<test>GET - OK - institutionCode: 01ABC_INST</test>',
      operationId: 'get/almaws/v1/task-lists/test',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/xml': { schema: resolver(type({})) },
          },
          description: 'OK',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': { description: 'Bad Request\n\n' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'GET Task-lists Test API',
      tags: ['Test'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/test',
    describeRoute({
      description:
        'This API is used to test if the API key was configured correctly, including read/write permissions.It returns a short XML (no schema available - the output is subject to changes) with the following structure:<test>POST - OK</test>',
      operationId: 'post/almaws/v1/task-lists/test',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/xml': { schema: resolver(type({})) },
          },
          description: 'OK',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': { description: 'Bad Request\n\n' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'POST Task-lists Test API',
      tags: ['Test'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
