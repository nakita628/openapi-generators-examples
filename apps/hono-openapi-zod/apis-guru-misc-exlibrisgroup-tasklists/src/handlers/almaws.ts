import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z
                  .object({
                    printout: z
                      .array(
                        z
                          .object({
                            date: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'The time that the letter has been send to the Printout Queue.',
                                examples: ['2019-11-07T08:08:38.614Z'],
                              })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({
                                description: 'The printout id.',
                                examples: ['129313760000121'],
                              })
                              .exactOptional(),
                            letter: z
                              .string()
                              .meta({
                                description: 'Letter Html body.',
                                examples: ['<div> Welcome to...</div>'],
                              })
                              .exactOptional(),
                            link: z
                              .string()
                              .meta({ examples: [''] })
                              .exactOptional(),
                            printer: z
                              .object({
                                desc: z
                                  .string()
                                  .meta({ examples: ['printer name'] })
                                  .exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: ['Printout Queue.'] })
                                  .exactOptional(),
                              })
                              .meta({ description: 'The printer.' })
                              .exactOptional(),
                            printout: z
                              .string()
                              .meta({ description: 'The printout name.', examples: ['Testing'] })
                              .exactOptional(),
                            size: z
                              .string()
                              .meta({ description: 'The size of the letter.', examples: ['3.6kb'] })
                              .exactOptional(),
                            source: z
                              .string()
                              .meta({
                                description: 'The user who printed the letter.',
                                examples: ['Implementor, Ex Libris'],
                              })
                              .exactOptional(),
                            status: z
                              .object({
                                desc: z
                                  .string()
                                  .meta({ examples: ['Pending'] })
                                  .exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: ['Pending'] })
                                  .exactOptional(),
                              })
                              .meta({
                                description: 'Status of the printout (Pending/Printed/Canceled).',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Printout Object.' }),
                      )
                      .meta({ description: 'printout object.' })
                      .exactOptional(),
                    total_record_count: z
                      .int32()
                      .meta({ description: 'The total number of printouts.', examples: [''] })
                      .exactOptional(),
                  })
                  .meta({ description: 'A list of printouts.' }),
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
      z.object({
        letter: z.string().default('ALL').exactOptional(),
        status: z.string().default('ALL').exactOptional(),
        printer_id: z.string().default('ALL').exactOptional(),
        printout_id: z.string().default('ALL').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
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
      z.object({
        letter: z.string().default('ALL').exactOptional(),
        status: z.string().default('ALL').exactOptional(),
        printer_id: z.string().default('ALL').exactOptional(),
        printout_id: z.string().default('ALL').exactOptional(),
        op: z.string(),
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
    validator('param', z.object({ printout_id: z.string() })),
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
    validator('param', z.object({ printout_id: z.string() })),
    validator('query', z.object({ op: z.string() })),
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
                z
                  .object({
                    requested_resource: z
                      .array(
                        z
                          .object({
                            location: z
                              .object({
                                call_number: z
                                  .string()
                                  .meta({
                                    description: 'Call number of the item.',
                                    examples: ['BD450 .T266 1989'],
                                  })
                                  .exactOptional(),
                                copy: z
                                  .array(
                                    z
                                      .object({
                                        alternative_call_number: z
                                          .string()
                                          .meta({
                                            description: 'Alternative call number.',
                                            examples: [''],
                                          })
                                          .exactOptional(),
                                        barcode: z
                                          .string()
                                          .meta({
                                            description: "The item's barcode.",
                                            examples: ['38751000062809'],
                                          })
                                          .exactOptional(),
                                        base_status: z
                                          .object({
                                            desc: z.string().exactOptional(),
                                            value: z
                                              .string()
                                              .meta({ examples: ['0'] })
                                              .exactOptional(),
                                          })
                                          .meta({ description: '' })
                                          .exactOptional(),
                                        link: z
                                          .string()
                                          .meta({ examples: [''] })
                                          .exactOptional(),
                                        pid: z
                                          .string()
                                          .meta({
                                            description: "The resource's pid.",
                                            examples: ['23321797470001021'],
                                          })
                                          .exactOptional(),
                                        storage_location_id: z
                                          .string()
                                          .meta({
                                            description: "The item's storage location id.",
                                            examples: ['159111000'],
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Specific copy of resource in a specific location.',
                                      }),
                                  )
                                  .meta({
                                    description: 'Copies of resource in a specific location.',
                                  })
                                  .exactOptional(),
                                holding_id: z
                                  .object({
                                    link: z.string().exactOptional(),
                                    value: z
                                      .string()
                                      .meta({ examples: ['22321797490001021'] })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Holding pid, a unique holding id that the resource is associated with.',
                                  })
                                  .exactOptional(),
                                library: z
                                  .object({
                                    desc: z.string().exactOptional(),
                                    value: z
                                      .string()
                                      .meta({ examples: ['TML'] })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Library of the requested resource. See [Get libraries API](https://developers.exlibrisgroup.com/alma/apis/conf/GET/gwPcGly021p29HpB7XTI4Dp4I8TKv6CAxBlD4LyRaVE=/37088dc9-c685-4641-bc7f-60b5ca7cabed).',
                                  })
                                  .exactOptional(),
                                shelving_location: z
                                  .string()
                                  .meta({ description: 'The location.', examples: ['STACK'] })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Location of the requested resource.' })
                              .exactOptional(),
                            request: z
                              .array(
                                z
                                  .object({
                                    comment: z
                                      .string()
                                      .meta({
                                        description: 'The related note of the request.',
                                        examples: ['your request is important to us'],
                                      })
                                      .exactOptional(),
                                    destination: z
                                      .object({
                                        desc: z.string().exactOptional(),
                                        value: z
                                          .string()
                                          .meta({ examples: [''] })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'The destination will be a library in most cases. However, it may at times be: A circulation desk (when the pickup location is a reading room) A Home/Office code, where the request is for personal delivery A Work Order department',
                                      })
                                      .exactOptional(),
                                    id: z
                                      .string()
                                      .meta({
                                        description: 'The identifier of the request in Alma.',
                                        examples: ['1117421001021'],
                                      })
                                      .exactOptional(),
                                    link: z
                                      .string()
                                      .meta({ examples: [''] })
                                      .exactOptional(),
                                    printed: z
                                      .boolean()
                                      .meta({
                                        description: 'Indication whether the request is printed.',
                                        examples: ['true'],
                                      })
                                      .exactOptional(),
                                    reported: z
                                      .boolean()
                                      .meta({
                                        description: 'Indication whether the request is reported.',
                                        examples: ['true'],
                                      })
                                      .exactOptional(),
                                    request_date: z.iso
                                      .date()
                                      .meta({
                                        description:
                                          'Deprecated - use request_time instead. The request date.',
                                        examples: ['2015-05-05Z'],
                                      })
                                      .exactOptional(),
                                    request_sub_type: z
                                      .object({
                                        desc: z.string().exactOptional(),
                                        value: z
                                          .string()
                                          .meta({ examples: [''] })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'The sub type of the request.' })
                                      .exactOptional(),
                                    request_time: z.iso
                                      .datetime({ offset: true })
                                      .meta({
                                        description:
                                          'The creation date and exact time of the request. Output parameter.',
                                        examples: ['2013-11-12T14:59:59.000Z'],
                                      })
                                      .exactOptional(),
                                    request_type: z
                                      .enum([
                                        'BOOKING',
                                        'DIGITIZATION',
                                        'HOLD',
                                        'MOVE',
                                        'WORK_ORDER',
                                      ])
                                      .meta({ description: '' }),
                                    requester: z
                                      .object({
                                        desc: z.string().exactOptional(),
                                        value: z
                                          .string()
                                          .meta({ examples: ['John Smith'] })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'A description of the requester.' })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Request object.' }),
                              )
                              .meta({ description: 'Requests for resource.' })
                              .exactOptional(),
                            resource_metadata: z
                              .object({
                                author: z
                                  .string()
                                  .meta({
                                    description:
                                      'An entity primarily responsible for making the resource.',
                                    examples: ['Taylor, Charles, 1931-'],
                                  })
                                  .exactOptional(),
                                isbn: z
                                  .string()
                                  .meta({
                                    description: 'ISBN',
                                    examples: ['0674824253 (alk. paper)'],
                                  })
                                  .exactOptional(),
                                issn: z
                                  .string()
                                  .meta({ description: 'ISSN', examples: [''] })
                                  .exactOptional(),
                                mms_id: z
                                  .object({
                                    link: z.string().exactOptional(),
                                    value: z
                                      .string()
                                      .meta({ examples: ['99102122810001021'] })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'The MMS id of the resource. See [GET BIB API](https://developers.exlibrisgroup.com/alma/apis/bibs/GET/gwPcGly021om4RTvtjbPleCklCGxeYAf3JPdiJpJhUA=/af2fb69d-64f4-42bc-bb05-d8a0ae56936e).',
                                  })
                                  .exactOptional(),
                                publication_place: z
                                  .string()
                                  .meta({
                                    description: 'Place of publication.',
                                    examples: ['Cambridge, Mass. :'],
                                  })
                                  .exactOptional(),
                                publication_year: z
                                  .string()
                                  .meta({
                                    description:
                                      'The year associated with the publication of the resource.',
                                    examples: ['1989'],
                                  })
                                  .exactOptional(),
                                publisher: z
                                  .string()
                                  .meta({
                                    description:
                                      'An entity responsible for making the resource available.',
                                    examples: ['Harvard University'],
                                  })
                                  .exactOptional(),
                                title: z
                                  .string()
                                  .meta({
                                    description: 'The resource title.',
                                    examples: [
                                      'Sources of the self : the making of the modern identity / Charles Taylor.',
                                    ],
                                  })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Metadata about the requested resource.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Requested resource to be picked from the shelf.' }),
                      )
                      .meta({ description: 'Requested resource object.' })
                      .exactOptional(),
                    total_record_count: z
                      .int32()
                      .meta({
                        description: 'The total number of requested resources.',
                        examples: [''],
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A list of requested resources.' }),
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
      z.object({
        library: z.string(),
        circ_desk: z.string(),
        location: z.string().default('').exactOptional(),
        order_by: z.string().default('call_number').exactOptional(),
        direction: z.string().default('asc').exactOptional(),
        pickup_inst: z.string().default('').exactOptional(),
        reported: z.string().default('').exactOptional(),
        printed: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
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
      z.object({
        library: z.string().default('').exactOptional(),
        circ_desk: z.string().default('').exactOptional(),
        op: z.string().default('').exactOptional(),
        location: z.string().default('').exactOptional(),
        pickup_inst: z.string().default('').exactOptional(),
        reported: z.string().default('').exactOptional(),
        printed: z.string().default('').exactOptional(),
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
                z
                  .object({
                    total_record_count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description:
                          'The total number of resource sharing requests in the given list.',
                        examples: [''],
                      })
                      .exactOptional(),
                    user_resource_sharing_request: z
                      .array(
                        z
                          .object({
                            additional_barcode: z
                              .array(z.string().meta({ examples: ['00023705571000021'] }))
                              .meta({
                                description:
                                  'List of additional barcodes. Note that the first one appears in the main barcode field.',
                              })
                              .exactOptional(),
                            additional_person_name: z
                              .string()
                              .meta({
                                description: 'The name of an additional contact.',
                                examples: ['John Smith'],
                              })
                              .exactOptional(),
                            agree_to_copyright_terms: z
                              .boolean()
                              .meta({
                                description:
                                  'Indication whether the requester has agreed to the copyright terms. Mandatory for borrowing requests. Currently not relevant for lending requests.',
                                examples: ['true'],
                              })
                              .exactOptional(),
                            allow_other_formats: z
                              .boolean()
                              .meta({
                                description:
                                  'Indication whether other formats besides the value in format field are acceptable. Default is false.',
                                examples: ['true'],
                              })
                              .exactOptional(),
                            author: z
                              .string()
                              .meta({
                                description: 'Author of the requested resource.',
                                examples: ['John Smith'],
                              })
                              .exactOptional(),
                            author_initials: z
                              .string()
                              .meta({
                                description: 'Author initials of the requested resource.',
                                examples: ['J.S'],
                              })
                              .exactOptional(),
                            barcode: z
                              .string()
                              .meta({
                                description: 'Barcode of the requested resource.',
                                examples: ['00023705571000021'],
                              })
                              .exactOptional(),
                            bib_note: z
                              .string()
                              .meta({
                                description: 'The note of the bibliographic record.',
                                examples: [''],
                              })
                              .exactOptional(),
                            call_number: z
                              .string()
                              .meta({
                                description:
                                  'The call number of the book. Indicates the library shelf on which the books are located.',
                                examples: ['1'],
                              })
                              .exactOptional(),
                            chapter: z
                              .string()
                              .meta({
                                description:
                                  'The chapter number in the journal that contains the article.',
                                examples: ['4'],
                              })
                              .exactOptional(),
                            chapter_author: z
                              .string()
                              .meta({
                                description: 'For a book chapter, the author of this chapter.',
                                examples: ['John Smith'],
                              })
                              .exactOptional(),
                            chapter_title: z
                              .string()
                              .meta({
                                description: 'For a book chapter, the title of this chapter.',
                                examples: ['Chapter title'],
                              })
                              .exactOptional(),
                            citation_type: z
                              .object({
                                desc: z.string().exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: ['BK'] })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  "Type of the requested resource. For example, book or article. Mandatory for borrowing requests. Mandatory when creating a lending request unless mms_id is supplied. For borrowing requests, possible codes are listed in 'PhysicalReadingListCitationTypes' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API): BK / CR. For lending requests, possible codes are listed in PR_CitationType [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API): BOOK / JOURNAL.",
                              })
                              .exactOptional(),
                            copyright_status: z
                              .object({
                                desc: z.string().exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: ['APPROVED'] })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  "The copyright status of the request. Relevant if requested format is Digital, and 'rs_borrower_copyright_management' in customer parameters is true. Possible options are listed in 'ResourceSharingCopyrightsStatus' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API), default is generated per request. Relevant for GET, POST and PUT of borrowing requests, and GET of lending requests.",
                              })
                              .exactOptional(),
                            created_date: z.iso
                              .date()
                              .meta({
                                description: 'The request creation date.',
                                examples: ['2013-11-12Z'],
                              })
                              .exactOptional(),
                            created_time: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description: 'The request creation time.',
                                examples: ['2019-12-18T14:36:48.659Z'],
                              })
                              .exactOptional(),
                            doi: z
                              .string()
                              .meta({
                                description: 'The doi of the requested resource.',
                                examples: [''],
                              })
                              .exactOptional(),
                            edition: z
                              .string()
                              .meta({
                                description: 'The edition of the requested resource.',
                                examples: ['1'],
                              })
                              .exactOptional(),
                            editor: z
                              .string()
                              .meta({
                                description:
                                  'The editor of the book (typically used for books where chapters have different authors).',
                                examples: ['John Smith'],
                              })
                              .exactOptional(),
                            end_page: z
                              .string()
                              .meta({
                                description: 'The end page of the requested resource.',
                                examples: ['49'],
                              })
                              .exactOptional(),
                            external_id: z
                              .string()
                              .meta({
                                description:
                                  'External identifier of the resource sharing request. Mandatory when creating a lending request.',
                                examples: ['12013330000874120'],
                              })
                              .exactOptional(),
                            format: z
                              .object({
                                desc: z.string().exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: ['PHYSICAL'] })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Format of the resource requested. For example, physical or digital. Mandatory. Possible codes are listed in RequestFormats [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).',
                              })
                              .exactOptional(),
                            fund: z
                              .object({
                                desc: z.string().exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: [''] })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'The code of the fund. Not relevant for lending requests.',
                              })
                              .exactOptional(),
                            has_active_notes: z
                              .boolean()
                              .meta({
                                description:
                                  'Indication whether the request has active notes. Output parameter.',
                                examples: ['false'],
                              })
                              .exactOptional(),
                            isbn: z
                              .string()
                              .meta({
                                description: 'ISBN of the requested resource.',
                                examples: ['0674824253 (alk. paper)'],
                              })
                              .exactOptional(),
                            issn: z
                              .string()
                              .meta({
                                description: 'ISSN of the requested resource.',
                                examples: [''],
                              })
                              .exactOptional(),
                            issue: z
                              .string()
                              .meta({
                                description: 'The issue of the requested resource.',
                                examples: [''],
                              })
                              .exactOptional(),
                            journal_title: z
                              .string()
                              .meta({
                                description:
                                  'The title of the journal. Relevant when an article is requested.',
                                examples: ['Journal title'],
                              })
                              .exactOptional(),
                            last_interest_date: z.iso
                              .date()
                              .meta({
                                description: 'Last date the request is needed. Optional.',
                                examples: ['2013-12-13Z'],
                              })
                              .exactOptional(),
                            last_modified_date: z.iso
                              .date()
                              .meta({
                                description:
                                  'Date by which the last change to the request was made.',
                                examples: ['2015-10-11Z'],
                              })
                              .exactOptional(),
                            last_modified_time: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'Time by which the last change to the request was made.',
                                examples: ['2019-12-18T14:36:48.659Z'],
                              })
                              .exactOptional(),
                            lcc_number: z
                              .string()
                              .meta({
                                description: 'The library of congress number of the book.',
                                examples: ['102188800001'],
                              })
                              .exactOptional(),
                            level_of_service: z
                              .object({
                                desc: z.string().exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: ['NORMAL_LOCAL'] })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  "The code of the resource sharing request Level of Service. Possible options are listed in 'LevelOfService' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API), default is generated per request.",
                              })
                              .exactOptional(),
                            lost_damaged_fee: z
                              .lazy(
                                () =>
                                  Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                              )
                              .exactOptional(),
                            maximum_fee: z
                              .float32()
                              .meta({
                                description:
                                  'Maximum fee the user is willing to pay for the request. Currently not relevant for lending requests.',
                                examples: ['2000.0'],
                              })
                              .exactOptional(),
                            mms_id: z
                              .string()
                              .meta({
                                description:
                                  'MMS ID of the requested resource. Borrowing request: this is relevant after physical material has arrived. Lending request: if supplied when creating a request, the request will be attached to this bib record. See [GET BIB API](https://developers.exlibrisgroup.com/alma/apis/bibs/GET/gwPcGly021om4RTvtjbPleCklCGxeYAf3JPdiJpJhUA=/af2fb69d-64f4-42bc-bb05-d8a0ae56936e).',
                                examples: ['9933745180101020'],
                              })
                              .exactOptional(),
                            need_patron_info: z
                              .boolean()
                              .meta({
                                description:
                                  'Indication whether patron information is needed. Not relevant for lending requests.',
                                examples: ['true'],
                              })
                              .exactOptional(),
                            note: z
                              .string()
                              .meta({ description: 'General note.', examples: [''] })
                              .exactOptional(),
                            oclc_number: z
                              .string()
                              .meta({
                                description: 'The oclc number of the book.',
                                examples: ['100100100'],
                              })
                              .exactOptional(),
                            other_standard_id: z
                              .string()
                              .meta({
                                description: 'The other standard id of the requested resource.',
                                examples: ['100100100'],
                              })
                              .exactOptional(),
                            owner: z
                              .string()
                              .meta({
                                description:
                                  'The resource sharing library code. See [Get libraries API](https://developers.exlibrisgroup.com/alma/apis/conf/GET/gwPcGly021p29HpB7XTI4Dp4I8TKv6CAxBlD4LyRaVE=/37088dc9-c685-4641-bc7f-60b5ca7cabed). Borrowing request: Optional. Used only when there are more than one resource sharing library defined for the user. Lending request: Mandatory.',
                                examples: ['John Smith'],
                              })
                              .exactOptional(),
                            pages: z
                              .string()
                              .meta({
                                description: 'The relevant pages of the requested resource.',
                                examples: [''],
                              })
                              .exactOptional(),
                            part: z
                              .string()
                              .meta({
                                description: 'The part of the requested resource.',
                                examples: [''],
                              })
                              .exactOptional(),
                            partner: z
                              .object({
                                desc: z.string().exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: ['10218885421021'] })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'The code of the partner related to this request. See [Get partners API](https://developers.exlibrisgroup.com/alma/apis/partners/GET/gwPcGly021piAVNPLaef7suP1zfa6Lui/8883ef41-c3b8-4792-9ff8-cb6b729d6e07). Mandatory when creating a lending request.',
                              })
                              .exactOptional(),
                            pickup_location: z
                              .object({
                                desc: z.string().exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: ['ONL'] })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'The pickup library code where the resource will be delivered. Relevant and mandatory for physical format delivery Borrowing request. Optional for digital format. Not relevant for lending requests.',
                              })
                              .exactOptional(),
                            pickup_location_type: z
                              .string()
                              .meta({
                                description:
                                  'The pickup location type. The pickup location type. Possible values are: LIBRARY, CIRCULATION_DESK.',
                                examples: ['LIBRARY'],
                              })
                              .exactOptional(),
                            place_of_publication: z
                              .string()
                              .meta({
                                description: 'The publication place of the requested resource.',
                                examples: ['Cambridge, Mass. :'],
                              })
                              .exactOptional(),
                            pmid: z
                              .string()
                              .meta({
                                description: 'The pmid of the requested resource.',
                                examples: ['1284442031021'],
                              })
                              .exactOptional(),
                            preferred_send_method: z
                              .object({
                                desc: z.string().exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: ['ARIEL'] })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  "Preferred send method. Possible options are listed in 'ResourceSharingRequestSendMethod' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Currently not relevant for lending requests.",
                              })
                              .exactOptional(),
                            printed: z
                              .boolean()
                              .meta({
                                description:
                                  'Indication whether the request is printed. Output parameter. Relevant for lending requests.',
                                examples: ['true'],
                              })
                              .exactOptional(),
                            publisher: z
                              .string()
                              .meta({
                                description: 'Publisher of the requested resource.',
                                examples: ['John Smith'],
                              })
                              .exactOptional(),
                            reading_room: z
                              .object({
                                desc: z.string().exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: [''] })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'The code of the reading room where the item will be picked up. Mandatory when for_reading_room_only is true. Not relevant for lending requests.',
                              })
                              .exactOptional(),
                            receive_cost: z
                              .lazy(
                                () =>
                                  Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                              )
                              .exactOptional(),
                            remote_record_id: z
                              .string()
                              .meta({
                                description: 'The remote record id of the requested resource.',
                                examples: ['100100100'],
                              })
                              .exactOptional(),
                            reported: z
                              .boolean()
                              .meta({
                                description:
                                  'Indication whether the request is reported. Output parameter. Relevant for lending requests.',
                                examples: ['false'],
                              })
                              .exactOptional(),
                            request_cost: z
                              .lazy(
                                () =>
                                  Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                              )
                              .exactOptional(),
                            request_id: z
                              .string()
                              .meta({
                                description:
                                  'Internal identifier of the resource sharing request in Alma, generated by Alma. Should be used in subsequent queries regarding the request.',
                                examples: ['1001966830001021'],
                              })
                              .exactOptional(),
                            requested_language: z
                              .object({
                                desc: z.string().exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: ['ml'] })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'The requested language for the resource sharing request. Possible codes are the enabled fields in ResourceSharingLanguages [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Default is null.',
                              })
                              .exactOptional(),
                            requested_media: z
                              .string()
                              .meta({
                                description:
                                  "A description of the requested media. possible values are 1-7 (codes from request media code table), and the codes from 'AdditionalRequestedMedia' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). The valid values are according to the Requested media definition mapping table.",
                                examples: ['1'],
                              })
                              .exactOptional(),
                            requester: z
                              .object({
                                desc: z.string().exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: ['Jane doe'] })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'The primary identifier and full name of the requesting user. Relevant for borrowing requests. Not relevant for lending requests.',
                              })
                              .exactOptional(),
                            rs_note: z
                              .array(
                                z
                                  .object({
                                    content: z
                                      .string()
                                      .meta({
                                        description: "The note's text. Mandatory.",
                                        examples: [''],
                                      })
                                      .exactOptional(),
                                    created_by: z
                                      .string()
                                      .meta({
                                        description: 'The creator of the note.',
                                        examples: [''],
                                      })
                                      .exactOptional(),
                                    created_date: z.iso
                                      .date()
                                      .meta({
                                        description:
                                          'The creation date of the note. Default is the current date.',
                                        examples: ['2024-05-30Z'],
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Specific related note.' }),
                              )
                              .meta({
                                description:
                                  'List of related notes that appear in the Notes tab in the UI..',
                              })
                              .exactOptional(),
                            series_title_number: z
                              .string()
                              .meta({
                                description: 'The series title number of the requested resource.',
                                examples: ['100'],
                              })
                              .exactOptional(),
                            shipping_cost: z
                              .object({
                                currency: z
                                  .object({
                                    desc: z.string().exactOptional(),
                                    value: z
                                      .string()
                                      .meta({ examples: ['USD'] })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      "The currency. Possible values are listed in 'Currency_CT' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).",
                                  }),
                                sum: z
                                  .number()
                                  .meta({ description: 'The total sum.', examples: ['0.00'] }),
                              })
                              .meta({ description: '' })
                              .exactOptional(),
                            source: z
                              .string()
                              .meta({
                                description: 'The source of the requested resource.',
                                examples: [''],
                              })
                              .exactOptional(),
                            specific_edition: z
                              .boolean()
                              .meta({
                                description:
                                  'Indication whether edition is used in ISO Protocol and in Locate process. Default is true. Relevant when a book is requested.',
                                examples: ['true'],
                              })
                              .exactOptional(),
                            start_page: z
                              .string()
                              .meta({
                                description: 'The relevant start page of the requested resource.',
                                examples: ['2'],
                              })
                              .exactOptional(),
                            status: z
                              .object({
                                desc: z.string().exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: ['ACTIVE'] })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'The resource sharing request status. Borrowing request: Possible codes are listed in MandatoryBorrowingWorkflowSteps or OptionalBorrowingWorkflowSteps [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Lending request: Possible codes are listed in MandatoryLendingWorkflowSteps or OptionalLendingWorkflowSteps [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).',
                              })
                              .exactOptional(),
                            supplied_format: z
                              .object({
                                desc: z.string().exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: ['DIGITAL'] })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Format of the supplied item. For example, physical or digital. Possible codes are listed in RequestFormats [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Relevant only after the request is supplied.',
                              })
                              .exactOptional(),
                            text_email: z
                              .string()
                              .meta({
                                description:
                                  "Borrowing request: In use with alternative_address only. In use when sending in digital format. Lending request: Requester's Email.",
                                examples: [''],
                              })
                              .exactOptional(),
                            text_postal_1: z
                              .string()
                              .meta({
                                description:
                                  'In use with alternative_address only. Not relevant for lending requests.',
                                examples: [''],
                              })
                              .exactOptional(),
                            text_postal_2: z
                              .string()
                              .meta({
                                description:
                                  'In use with alternative_address only. Not relevant for lending requests.',
                                examples: [''],
                              })
                              .exactOptional(),
                            text_postal_3: z
                              .string()
                              .meta({
                                description:
                                  'In use with alternative_address only. Not relevant for lending requests.',
                                examples: [''],
                              })
                              .exactOptional(),
                            text_postal_4: z
                              .string()
                              .meta({
                                description:
                                  'In use with alternative_address only. Not relevant for lending requests.',
                                examples: [''],
                              })
                              .exactOptional(),
                            title: z
                              .string()
                              .meta({
                                description:
                                  'Title of the requested resource. Mandatory unless mms_id is supplied.',
                                examples: ['Harry Potter'],
                              })
                              .exactOptional(),
                            use_alternative_address: z
                              .boolean()
                              .meta({
                                description:
                                  'An indication of whether the delivery should be to an alternative address. Default is false. Not relevant for lending requests.',
                                examples: ['false'],
                              })
                              .exactOptional(),
                            user_request: z
                              .object({
                                link: z.string().exactOptional(),
                                value: z
                                  .string()
                                  .meta({ examples: [''] })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  "The request linked to the resource sharing request. Borrowing requests: this is the related user request. Lending requests: this is the move/digitization request (if exists). See [GET user's request API](https://developers.exlibrisgroup.com/alma/apis/users/GET/gwPcGly021r0XQMGAttqcPPFoLNxBoEZbQsUC/MWTX7aNWi0EYKYFUfYyI8KvpG73JPdiJpJhUA=/0aa8d36f-53d6-48ff-8996-485b90b103e4).",
                              })
                              .exactOptional(),
                            volume: z
                              .string()
                              .meta({
                                description:
                                  'The volume number of the journal that contains the article.',
                                examples: ['10'],
                              })
                              .exactOptional(),
                            willing_to_pay: z
                              .boolean()
                              .meta({
                                description:
                                  'Indication whether patron is willing to pay. Currently not relevant for lending requests.',
                                examples: ['false'],
                              })
                              .exactOptional(),
                            year: z
                              .string()
                              .meta({
                                description: 'Publication date of the requested resource.',
                                examples: ['2010'],
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Resource sharing request Object.' }),
                      )
                      .meta({ description: 'UserResourceSharingRequest object.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'A list of resource sharing requests.' }),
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
      z.object({
        library: z.string().default('').exactOptional(),
        status: z.string().default('').exactOptional(),
        printed: z.string().default('').exactOptional(),
        reported: z.string().default('').exactOptional(),
        partner: z.string().default('').exactOptional(),
        requested_format: z.string().default('').exactOptional(),
        supplied_format: z.string().default('').exactOptional(),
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
      z.object({
        library: z.string().default('').exactOptional(),
        op: z.string().default('').exactOptional(),
        status: z.string().default('').exactOptional(),
        printed: z.string().default('').exactOptional(),
        reported: z.string().default('').exactOptional(),
        partner: z.string().default('').exactOptional(),
        requested_format: z.string().default('').exactOptional(),
        supplied_format: z.string().default('').exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/xml': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/xml': { schema: resolver(z.object({})) },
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
