import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.pipe(
                  v.partial(
                    v.object({
                      printout: v.pipe(
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                date: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description(
                                    'The time that the letter has been send to the Printout Queue.',
                                  ),
                                  v.metadata({ examples: ['2019-11-07T08:08:38.614Z'] }),
                                ),
                                id: v.pipe(
                                  v.string(),
                                  v.description('The printout id.'),
                                  v.metadata({ examples: ['129313760000121'] }),
                                ),
                                letter: v.pipe(
                                  v.string(),
                                  v.description('Letter Html body.'),
                                  v.metadata({ examples: ['<div> Welcome to...</div>'] }),
                                ),
                                link: v.pipe(v.string(), v.metadata({ examples: [''] })),
                                printer: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['printer name'] }),
                                      ),
                                      value: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['Printout Queue.'] }),
                                      ),
                                    }),
                                  ),
                                  v.description('The printer.'),
                                ),
                                printout: v.pipe(
                                  v.string(),
                                  v.description('The printout name.'),
                                  v.metadata({ examples: ['Testing'] }),
                                ),
                                size: v.pipe(
                                  v.string(),
                                  v.description('The size of the letter.'),
                                  v.metadata({ examples: ['3.6kb'] }),
                                ),
                                source: v.pipe(
                                  v.string(),
                                  v.description('The user who printed the letter.'),
                                  v.metadata({ examples: ['Implementor, Ex Libris'] }),
                                ),
                                status: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['Pending'] }),
                                      ),
                                      value: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['Pending'] }),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Status of the printout (Pending/Printed/Canceled).',
                                  ),
                                ),
                              }),
                            ),
                            v.description('Printout Object.'),
                          ),
                        ),
                        v.description('printout object.'),
                      ),
                      total_record_count: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description('The total number of printouts.'),
                        v.metadata({ examples: [''] }),
                      ),
                    }),
                  ),
                  v.description('A list of printouts.'),
                ),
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
      v.object({
        letter: v.optional(v.string(), 'ALL'),
        status: v.optional(v.string(), 'ALL'),
        printer_id: v.optional(v.string(), 'ALL'),
        printout_id: v.optional(v.string(), 'ALL'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
      v.object({
        letter: v.optional(v.string(), 'ALL'),
        status: v.optional(v.string(), 'ALL'),
        printer_id: v.optional(v.string(), 'ALL'),
        printout_id: v.optional(v.string(), 'ALL'),
        op: v.string(),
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
    validator('param', v.object({ printout_id: v.string() })),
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
    validator('param', v.object({ printout_id: v.string() })),
    validator('query', v.object({ op: v.string() })),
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
                v.pipe(
                  v.partial(
                    v.object({
                      requested_resource: v.pipe(
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                location: v.pipe(
                                  v.partial(
                                    v.object({
                                      call_number: v.pipe(
                                        v.string(),
                                        v.description('Call number of the item.'),
                                        v.metadata({ examples: ['BD450 .T266 1989'] }),
                                      ),
                                      copy: v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                alternative_call_number: v.pipe(
                                                  v.string(),
                                                  v.description('Alternative call number.'),
                                                  v.metadata({ examples: [''] }),
                                                ),
                                                barcode: v.pipe(
                                                  v.string(),
                                                  v.description("The item's barcode."),
                                                  v.metadata({ examples: ['38751000062809'] }),
                                                ),
                                                base_status: v.pipe(
                                                  v.partial(
                                                    v.object({
                                                      desc: v.string(),
                                                      value: v.pipe(
                                                        v.string(),
                                                        v.metadata({ examples: ['0'] }),
                                                      ),
                                                    }),
                                                  ),
                                                  v.description(''),
                                                ),
                                                link: v.pipe(
                                                  v.string(),
                                                  v.metadata({ examples: [''] }),
                                                ),
                                                pid: v.pipe(
                                                  v.string(),
                                                  v.description("The resource's pid."),
                                                  v.metadata({ examples: ['23321797470001021'] }),
                                                ),
                                                storage_location_id: v.pipe(
                                                  v.string(),
                                                  v.description("The item's storage location id."),
                                                  v.metadata({ examples: ['159111000'] }),
                                                ),
                                              }),
                                            ),
                                            v.description(
                                              'Specific copy of resource in a specific location.',
                                            ),
                                          ),
                                        ),
                                        v.description('Copies of resource in a specific location.'),
                                      ),
                                      holding_id: v.pipe(
                                        v.partial(
                                          v.object({
                                            link: v.string(),
                                            value: v.pipe(
                                              v.string(),
                                              v.metadata({ examples: ['22321797490001021'] }),
                                            ),
                                          }),
                                        ),
                                        v.description(
                                          'Holding pid, a unique holding id that the resource is associated with.',
                                        ),
                                      ),
                                      library: v.pipe(
                                        v.partial(
                                          v.object({
                                            desc: v.string(),
                                            value: v.pipe(
                                              v.string(),
                                              v.metadata({ examples: ['TML'] }),
                                            ),
                                          }),
                                        ),
                                        v.description(
                                          'Library of the requested resource. See [Get libraries API](https://developers.exlibrisgroup.com/alma/apis/conf/GET/gwPcGly021p29HpB7XTI4Dp4I8TKv6CAxBlD4LyRaVE=/37088dc9-c685-4641-bc7f-60b5ca7cabed).',
                                        ),
                                      ),
                                      shelving_location: v.pipe(
                                        v.string(),
                                        v.description('The location.'),
                                        v.metadata({ examples: ['STACK'] }),
                                      ),
                                    }),
                                  ),
                                  v.description('Location of the requested resource.'),
                                ),
                                request: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        comment: v.optional(
                                          v.pipe(
                                            v.string(),
                                            v.description('The related note of the request.'),
                                            v.metadata({
                                              examples: ['your request is important to us'],
                                            }),
                                          ),
                                        ),
                                        destination: v.optional(
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                desc: v.string(),
                                                value: v.pipe(
                                                  v.string(),
                                                  v.metadata({ examples: [''] }),
                                                ),
                                              }),
                                            ),
                                            v.description(
                                              'The destination will be a library in most cases. However, it may at times be: A circulation desk (when the pickup location is a reading room) A Home/Office code, where the request is for personal delivery A Work Order department',
                                            ),
                                          ),
                                        ),
                                        id: v.optional(
                                          v.pipe(
                                            v.string(),
                                            v.description('The identifier of the request in Alma.'),
                                            v.metadata({ examples: ['1117421001021'] }),
                                          ),
                                        ),
                                        link: v.optional(
                                          v.pipe(v.string(), v.metadata({ examples: [''] })),
                                        ),
                                        printed: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Indication whether the request is printed.',
                                            ),
                                            v.metadata({ examples: ['true'] }),
                                          ),
                                        ),
                                        reported: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Indication whether the request is reported.',
                                            ),
                                            v.metadata({ examples: ['true'] }),
                                          ),
                                        ),
                                        request_date: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                              ),
                                            ),
                                            v.description(
                                              'Deprecated - use request_time instead. The request date.',
                                            ),
                                            v.metadata({ examples: ['2015-05-05Z'] }),
                                          ),
                                        ),
                                        request_sub_type: v.optional(
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                desc: v.string(),
                                                value: v.pipe(
                                                  v.string(),
                                                  v.metadata({ examples: [''] }),
                                                ),
                                              }),
                                            ),
                                            v.description('The sub type of the request.'),
                                          ),
                                        ),
                                        request_time: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                              ),
                                            ),
                                            v.description(
                                              'The creation date and exact time of the request. Output parameter.',
                                            ),
                                            v.metadata({ examples: ['2013-11-12T14:59:59.000Z'] }),
                                          ),
                                        ),
                                        request_type: v.pipe(
                                          v.picklist([
                                            'BOOKING',
                                            'DIGITIZATION',
                                            'HOLD',
                                            'MOVE',
                                            'WORK_ORDER',
                                          ]),
                                          v.description(''),
                                        ),
                                        requester: v.optional(
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                desc: v.string(),
                                                value: v.pipe(
                                                  v.string(),
                                                  v.metadata({ examples: ['John Smith'] }),
                                                ),
                                              }),
                                            ),
                                            v.description('A description of the requester.'),
                                          ),
                                        ),
                                      }),
                                      v.description('Request object.'),
                                    ),
                                  ),
                                  v.description('Requests for resource.'),
                                ),
                                resource_metadata: v.pipe(
                                  v.partial(
                                    v.object({
                                      author: v.pipe(
                                        v.string(),
                                        v.description(
                                          'An entity primarily responsible for making the resource.',
                                        ),
                                        v.metadata({ examples: ['Taylor, Charles, 1931-'] }),
                                      ),
                                      isbn: v.pipe(
                                        v.string(),
                                        v.description('ISBN'),
                                        v.metadata({ examples: ['0674824253 (alk. paper)'] }),
                                      ),
                                      issn: v.pipe(
                                        v.string(),
                                        v.description('ISSN'),
                                        v.metadata({ examples: [''] }),
                                      ),
                                      mms_id: v.pipe(
                                        v.partial(
                                          v.object({
                                            link: v.string(),
                                            value: v.pipe(
                                              v.string(),
                                              v.metadata({ examples: ['99102122810001021'] }),
                                            ),
                                          }),
                                        ),
                                        v.description(
                                          'The MMS id of the resource. See [GET BIB API](https://developers.exlibrisgroup.com/alma/apis/bibs/GET/gwPcGly021om4RTvtjbPleCklCGxeYAf3JPdiJpJhUA=/af2fb69d-64f4-42bc-bb05-d8a0ae56936e).',
                                        ),
                                      ),
                                      publication_place: v.pipe(
                                        v.string(),
                                        v.description('Place of publication.'),
                                        v.metadata({ examples: ['Cambridge, Mass. :'] }),
                                      ),
                                      publication_year: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The year associated with the publication of the resource.',
                                        ),
                                        v.metadata({ examples: ['1989'] }),
                                      ),
                                      publisher: v.pipe(
                                        v.string(),
                                        v.description(
                                          'An entity responsible for making the resource available.',
                                        ),
                                        v.metadata({ examples: ['Harvard University'] }),
                                      ),
                                      title: v.pipe(
                                        v.string(),
                                        v.description('The resource title.'),
                                        v.metadata({
                                          examples: [
                                            'Sources of the self : the making of the modern identity / Charles Taylor.',
                                          ],
                                        }),
                                      ),
                                    }),
                                  ),
                                  v.description('Metadata about the requested resource.'),
                                ),
                              }),
                            ),
                            v.description('Requested resource to be picked from the shelf.'),
                          ),
                        ),
                        v.description('Requested resource object.'),
                      ),
                      total_record_count: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description('The total number of requested resources.'),
                        v.metadata({ examples: [''] }),
                      ),
                    }),
                  ),
                  v.description('A list of requested resources.'),
                ),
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
      v.object({
        library: v.string(),
        circ_desk: v.string(),
        location: v.optional(v.string(), ''),
        order_by: v.optional(v.string(), 'call_number'),
        direction: v.optional(v.string(), 'asc'),
        pickup_inst: v.optional(v.string(), ''),
        reported: v.optional(v.string(), ''),
        printed: v.optional(v.string(), ''),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
      v.object({
        library: v.optional(v.string(), ''),
        circ_desk: v.optional(v.string(), ''),
        op: v.optional(v.string(), ''),
        location: v.optional(v.string(), ''),
        pickup_inst: v.optional(v.string(), ''),
        reported: v.optional(v.string(), ''),
        printed: v.optional(v.string(), ''),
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
                v.pipe(
                  v.partial(
                    v.object({
                      total_record_count: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description(
                          'The total number of resource sharing requests in the given list.',
                        ),
                        v.metadata({ examples: [''] }),
                      ),
                      user_resource_sharing_request: v.pipe(
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                additional_barcode: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['00023705571000021'] }),
                                    ),
                                  ),
                                  v.description(
                                    'List of additional barcodes. Note that the first one appears in the main barcode field.',
                                  ),
                                ),
                                additional_person_name: v.pipe(
                                  v.string(),
                                  v.description('The name of an additional contact.'),
                                  v.metadata({ examples: ['John Smith'] }),
                                ),
                                agree_to_copyright_terms: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indication whether the requester has agreed to the copyright terms. Mandatory for borrowing requests. Currently not relevant for lending requests.',
                                  ),
                                  v.metadata({ examples: ['true'] }),
                                ),
                                allow_other_formats: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indication whether other formats besides the value in format field are acceptable. Default is false.',
                                  ),
                                  v.metadata({ examples: ['true'] }),
                                ),
                                author: v.pipe(
                                  v.string(),
                                  v.description('Author of the requested resource.'),
                                  v.metadata({ examples: ['John Smith'] }),
                                ),
                                author_initials: v.pipe(
                                  v.string(),
                                  v.description('Author initials of the requested resource.'),
                                  v.metadata({ examples: ['J.S'] }),
                                ),
                                barcode: v.pipe(
                                  v.string(),
                                  v.description('Barcode of the requested resource.'),
                                  v.metadata({ examples: ['00023705571000021'] }),
                                ),
                                bib_note: v.pipe(
                                  v.string(),
                                  v.description('The note of the bibliographic record.'),
                                  v.metadata({ examples: [''] }),
                                ),
                                call_number: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The call number of the book. Indicates the library shelf on which the books are located.',
                                  ),
                                  v.metadata({ examples: ['1'] }),
                                ),
                                chapter: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The chapter number in the journal that contains the article.',
                                  ),
                                  v.metadata({ examples: ['4'] }),
                                ),
                                chapter_author: v.pipe(
                                  v.string(),
                                  v.description('For a book chapter, the author of this chapter.'),
                                  v.metadata({ examples: ['John Smith'] }),
                                ),
                                chapter_title: v.pipe(
                                  v.string(),
                                  v.description('For a book chapter, the title of this chapter.'),
                                  v.metadata({ examples: ['Chapter title'] }),
                                ),
                                citation_type: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.string(),
                                      value: v.pipe(v.string(), v.metadata({ examples: ['BK'] })),
                                    }),
                                  ),
                                  v.description(
                                    "Type of the requested resource. For example, book or article. Mandatory for borrowing requests. Mandatory when creating a lending request unless mms_id is supplied. For borrowing requests, possible codes are listed in 'PhysicalReadingListCitationTypes' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API): BK / CR. For lending requests, possible codes are listed in PR_CitationType [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API): BOOK / JOURNAL.",
                                  ),
                                ),
                                copyright_status: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.string(),
                                      value: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['APPROVED'] }),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    "The copyright status of the request. Relevant if requested format is Digital, and 'rs_borrower_copyright_management' in customer parameters is true. Possible options are listed in 'ResourceSharingCopyrightsStatus' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API), default is generated per request. Relevant for GET, POST and PUT of borrowing requests, and GET of lending requests.",
                                  ),
                                ),
                                created_date: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                    ),
                                  ),
                                  v.description('The request creation date.'),
                                  v.metadata({ examples: ['2013-11-12Z'] }),
                                ),
                                created_time: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description('The request creation time.'),
                                  v.metadata({ examples: ['2019-12-18T14:36:48.659Z'] }),
                                ),
                                doi: v.pipe(
                                  v.string(),
                                  v.description('The doi of the requested resource.'),
                                  v.metadata({ examples: [''] }),
                                ),
                                edition: v.pipe(
                                  v.string(),
                                  v.description('The edition of the requested resource.'),
                                  v.metadata({ examples: ['1'] }),
                                ),
                                editor: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The editor of the book (typically used for books where chapters have different authors).',
                                  ),
                                  v.metadata({ examples: ['John Smith'] }),
                                ),
                                end_page: v.pipe(
                                  v.string(),
                                  v.description('The end page of the requested resource.'),
                                  v.metadata({ examples: ['49'] }),
                                ),
                                external_id: v.pipe(
                                  v.string(),
                                  v.description(
                                    'External identifier of the resource sharing request. Mandatory when creating a lending request.',
                                  ),
                                  v.metadata({ examples: ['12013330000874120'] }),
                                ),
                                format: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.string(),
                                      value: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['PHYSICAL'] }),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Format of the resource requested. For example, physical or digital. Mandatory. Possible codes are listed in RequestFormats [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).',
                                  ),
                                ),
                                fund: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.string(),
                                      value: v.pipe(v.string(), v.metadata({ examples: [''] })),
                                    }),
                                  ),
                                  v.description(
                                    'The code of the fund. Not relevant for lending requests.',
                                  ),
                                ),
                                has_active_notes: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indication whether the request has active notes. Output parameter.',
                                  ),
                                  v.metadata({ examples: ['false'] }),
                                ),
                                isbn: v.pipe(
                                  v.string(),
                                  v.description('ISBN of the requested resource.'),
                                  v.metadata({ examples: ['0674824253 (alk. paper)'] }),
                                ),
                                issn: v.pipe(
                                  v.string(),
                                  v.description('ISSN of the requested resource.'),
                                  v.metadata({ examples: [''] }),
                                ),
                                issue: v.pipe(
                                  v.string(),
                                  v.description('The issue of the requested resource.'),
                                  v.metadata({ examples: [''] }),
                                ),
                                journal_title: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The title of the journal. Relevant when an article is requested.',
                                  ),
                                  v.metadata({ examples: ['Journal title'] }),
                                ),
                                last_interest_date: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                    ),
                                  ),
                                  v.description('Last date the request is needed. Optional.'),
                                  v.metadata({ examples: ['2013-12-13Z'] }),
                                ),
                                last_modified_date: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                    ),
                                  ),
                                  v.description(
                                    'Date by which the last change to the request was made.',
                                  ),
                                  v.metadata({ examples: ['2015-10-11Z'] }),
                                ),
                                last_modified_time: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description(
                                    'Time by which the last change to the request was made.',
                                  ),
                                  v.metadata({ examples: ['2019-12-18T14:36:48.659Z'] }),
                                ),
                                lcc_number: v.pipe(
                                  v.string(),
                                  v.description('The library of congress number of the book.'),
                                  v.metadata({ examples: ['102188800001'] }),
                                ),
                                level_of_service: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.string(),
                                      value: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['NORMAL_LOCAL'] }),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    "The code of the resource sharing request Level of Service. Possible options are listed in 'LevelOfService' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API), default is generated per request.",
                                  ),
                                ),
                                lost_damaged_fee: v.lazy(
                                  () =>
                                    Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                                ),
                                maximum_fee: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description(
                                    'Maximum fee the user is willing to pay for the request. Currently not relevant for lending requests.',
                                  ),
                                  v.metadata({ examples: ['2000.0'] }),
                                ),
                                mms_id: v.pipe(
                                  v.string(),
                                  v.description(
                                    'MMS ID of the requested resource. Borrowing request: this is relevant after physical material has arrived. Lending request: if supplied when creating a request, the request will be attached to this bib record. See [GET BIB API](https://developers.exlibrisgroup.com/alma/apis/bibs/GET/gwPcGly021om4RTvtjbPleCklCGxeYAf3JPdiJpJhUA=/af2fb69d-64f4-42bc-bb05-d8a0ae56936e).',
                                  ),
                                  v.metadata({ examples: ['9933745180101020'] }),
                                ),
                                need_patron_info: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indication whether patron information is needed. Not relevant for lending requests.',
                                  ),
                                  v.metadata({ examples: ['true'] }),
                                ),
                                note: v.pipe(
                                  v.string(),
                                  v.description('General note.'),
                                  v.metadata({ examples: [''] }),
                                ),
                                oclc_number: v.pipe(
                                  v.string(),
                                  v.description('The oclc number of the book.'),
                                  v.metadata({ examples: ['100100100'] }),
                                ),
                                other_standard_id: v.pipe(
                                  v.string(),
                                  v.description('The other standard id of the requested resource.'),
                                  v.metadata({ examples: ['100100100'] }),
                                ),
                                owner: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The resource sharing library code. See [Get libraries API](https://developers.exlibrisgroup.com/alma/apis/conf/GET/gwPcGly021p29HpB7XTI4Dp4I8TKv6CAxBlD4LyRaVE=/37088dc9-c685-4641-bc7f-60b5ca7cabed). Borrowing request: Optional. Used only when there are more than one resource sharing library defined for the user. Lending request: Mandatory.',
                                  ),
                                  v.metadata({ examples: ['John Smith'] }),
                                ),
                                pages: v.pipe(
                                  v.string(),
                                  v.description('The relevant pages of the requested resource.'),
                                  v.metadata({ examples: [''] }),
                                ),
                                part: v.pipe(
                                  v.string(),
                                  v.description('The part of the requested resource.'),
                                  v.metadata({ examples: [''] }),
                                ),
                                partner: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.string(),
                                      value: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['10218885421021'] }),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'The code of the partner related to this request. See [Get partners API](https://developers.exlibrisgroup.com/alma/apis/partners/GET/gwPcGly021piAVNPLaef7suP1zfa6Lui/8883ef41-c3b8-4792-9ff8-cb6b729d6e07). Mandatory when creating a lending request.',
                                  ),
                                ),
                                pickup_location: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.string(),
                                      value: v.pipe(v.string(), v.metadata({ examples: ['ONL'] })),
                                    }),
                                  ),
                                  v.description(
                                    'The pickup library code where the resource will be delivered. Relevant and mandatory for physical format delivery Borrowing request. Optional for digital format. Not relevant for lending requests.',
                                  ),
                                ),
                                pickup_location_type: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The pickup location type. The pickup location type. Possible values are: LIBRARY, CIRCULATION_DESK.',
                                  ),
                                  v.metadata({ examples: ['LIBRARY'] }),
                                ),
                                place_of_publication: v.pipe(
                                  v.string(),
                                  v.description('The publication place of the requested resource.'),
                                  v.metadata({ examples: ['Cambridge, Mass. :'] }),
                                ),
                                pmid: v.pipe(
                                  v.string(),
                                  v.description('The pmid of the requested resource.'),
                                  v.metadata({ examples: ['1284442031021'] }),
                                ),
                                preferred_send_method: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.string(),
                                      value: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['ARIEL'] }),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    "Preferred send method. Possible options are listed in 'ResourceSharingRequestSendMethod' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Currently not relevant for lending requests.",
                                  ),
                                ),
                                printed: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indication whether the request is printed. Output parameter. Relevant for lending requests.',
                                  ),
                                  v.metadata({ examples: ['true'] }),
                                ),
                                publisher: v.pipe(
                                  v.string(),
                                  v.description('Publisher of the requested resource.'),
                                  v.metadata({ examples: ['John Smith'] }),
                                ),
                                reading_room: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.string(),
                                      value: v.pipe(v.string(), v.metadata({ examples: [''] })),
                                    }),
                                  ),
                                  v.description(
                                    'The code of the reading room where the item will be picked up. Mandatory when for_reading_room_only is true. Not relevant for lending requests.',
                                  ),
                                ),
                                receive_cost: v.lazy(
                                  () =>
                                    Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                                ),
                                remote_record_id: v.pipe(
                                  v.string(),
                                  v.description('The remote record id of the requested resource.'),
                                  v.metadata({ examples: ['100100100'] }),
                                ),
                                reported: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indication whether the request is reported. Output parameter. Relevant for lending requests.',
                                  ),
                                  v.metadata({ examples: ['false'] }),
                                ),
                                request_cost: v.lazy(
                                  () =>
                                    Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                                ),
                                request_id: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Internal identifier of the resource sharing request in Alma, generated by Alma. Should be used in subsequent queries regarding the request.',
                                  ),
                                  v.metadata({ examples: ['1001966830001021'] }),
                                ),
                                requested_language: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.string(),
                                      value: v.pipe(v.string(), v.metadata({ examples: ['ml'] })),
                                    }),
                                  ),
                                  v.description(
                                    'The requested language for the resource sharing request. Possible codes are the enabled fields in ResourceSharingLanguages [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Default is null.',
                                  ),
                                ),
                                requested_media: v.pipe(
                                  v.string(),
                                  v.description(
                                    "A description of the requested media. possible values are 1-7 (codes from request media code table), and the codes from 'AdditionalRequestedMedia' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). The valid values are according to the Requested media definition mapping table.",
                                  ),
                                  v.metadata({ examples: ['1'] }),
                                ),
                                requester: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.string(),
                                      value: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['Jane doe'] }),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'The primary identifier and full name of the requesting user. Relevant for borrowing requests. Not relevant for lending requests.',
                                  ),
                                ),
                                rs_note: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          content: v.pipe(
                                            v.string(),
                                            v.description("The note's text. Mandatory."),
                                            v.metadata({ examples: [''] }),
                                          ),
                                          created_by: v.pipe(
                                            v.string(),
                                            v.description('The creator of the note.'),
                                            v.metadata({ examples: [''] }),
                                          ),
                                          created_date: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                              ),
                                            ),
                                            v.description(
                                              'The creation date of the note. Default is the current date.',
                                            ),
                                            v.metadata({ examples: ['2024-05-30Z'] }),
                                          ),
                                        }),
                                      ),
                                      v.description('Specific related note.'),
                                    ),
                                  ),
                                  v.description(
                                    'List of related notes that appear in the Notes tab in the UI..',
                                  ),
                                ),
                                series_title_number: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The series title number of the requested resource.',
                                  ),
                                  v.metadata({ examples: ['100'] }),
                                ),
                                shipping_cost: v.pipe(
                                  v.object({
                                    currency: v.pipe(
                                      v.partial(
                                        v.object({
                                          desc: v.string(),
                                          value: v.pipe(
                                            v.string(),
                                            v.metadata({ examples: ['USD'] }),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        "The currency. Possible values are listed in 'Currency_CT' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).",
                                      ),
                                    ),
                                    sum: v.pipe(
                                      v.number(),
                                      v.description('The total sum.'),
                                      v.metadata({ examples: ['0.00'] }),
                                    ),
                                  }),
                                  v.description(''),
                                ),
                                source: v.pipe(
                                  v.string(),
                                  v.description('The source of the requested resource.'),
                                  v.metadata({ examples: [''] }),
                                ),
                                specific_edition: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indication whether edition is used in ISO Protocol and in Locate process. Default is true. Relevant when a book is requested.',
                                  ),
                                  v.metadata({ examples: ['true'] }),
                                ),
                                start_page: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The relevant start page of the requested resource.',
                                  ),
                                  v.metadata({ examples: ['2'] }),
                                ),
                                status: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.string(),
                                      value: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['ACTIVE'] }),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'The resource sharing request status. Borrowing request: Possible codes are listed in MandatoryBorrowingWorkflowSteps or OptionalBorrowingWorkflowSteps [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Lending request: Possible codes are listed in MandatoryLendingWorkflowSteps or OptionalLendingWorkflowSteps [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).',
                                  ),
                                ),
                                supplied_format: v.pipe(
                                  v.partial(
                                    v.object({
                                      desc: v.string(),
                                      value: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['DIGITAL'] }),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Format of the supplied item. For example, physical or digital. Possible codes are listed in RequestFormats [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Relevant only after the request is supplied.',
                                  ),
                                ),
                                text_email: v.pipe(
                                  v.string(),
                                  v.description(
                                    "Borrowing request: In use with alternative_address only. In use when sending in digital format. Lending request: Requester's Email.",
                                  ),
                                  v.metadata({ examples: [''] }),
                                ),
                                text_postal_1: v.pipe(
                                  v.string(),
                                  v.description(
                                    'In use with alternative_address only. Not relevant for lending requests.',
                                  ),
                                  v.metadata({ examples: [''] }),
                                ),
                                text_postal_2: v.pipe(
                                  v.string(),
                                  v.description(
                                    'In use with alternative_address only. Not relevant for lending requests.',
                                  ),
                                  v.metadata({ examples: [''] }),
                                ),
                                text_postal_3: v.pipe(
                                  v.string(),
                                  v.description(
                                    'In use with alternative_address only. Not relevant for lending requests.',
                                  ),
                                  v.metadata({ examples: [''] }),
                                ),
                                text_postal_4: v.pipe(
                                  v.string(),
                                  v.description(
                                    'In use with alternative_address only. Not relevant for lending requests.',
                                  ),
                                  v.metadata({ examples: [''] }),
                                ),
                                title: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Title of the requested resource. Mandatory unless mms_id is supplied.',
                                  ),
                                  v.metadata({ examples: ['Harry Potter'] }),
                                ),
                                use_alternative_address: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'An indication of whether the delivery should be to an alternative address. Default is false. Not relevant for lending requests.',
                                  ),
                                  v.metadata({ examples: ['false'] }),
                                ),
                                user_request: v.pipe(
                                  v.partial(
                                    v.object({
                                      link: v.string(),
                                      value: v.pipe(v.string(), v.metadata({ examples: [''] })),
                                    }),
                                  ),
                                  v.description(
                                    "The request linked to the resource sharing request. Borrowing requests: this is the related user request. Lending requests: this is the move/digitization request (if exists). See [GET user's request API](https://developers.exlibrisgroup.com/alma/apis/users/GET/gwPcGly021r0XQMGAttqcPPFoLNxBoEZbQsUC/MWTX7aNWi0EYKYFUfYyI8KvpG73JPdiJpJhUA=/0aa8d36f-53d6-48ff-8996-485b90b103e4).",
                                  ),
                                ),
                                volume: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The volume number of the journal that contains the article.',
                                  ),
                                  v.metadata({ examples: ['10'] }),
                                ),
                                willing_to_pay: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indication whether patron is willing to pay. Currently not relevant for lending requests.',
                                  ),
                                  v.metadata({ examples: ['false'] }),
                                ),
                                year: v.pipe(
                                  v.string(),
                                  v.description('Publication date of the requested resource.'),
                                  v.metadata({ examples: ['2010'] }),
                                ),
                              }),
                            ),
                            v.description('Resource sharing request Object.'),
                          ),
                        ),
                        v.description('UserResourceSharingRequest object.'),
                      ),
                    }),
                  ),
                  v.description('A list of resource sharing requests.'),
                ),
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
      v.object({
        library: v.optional(v.string(), ''),
        status: v.optional(v.string(), ''),
        printed: v.optional(v.string(), ''),
        reported: v.optional(v.string(), ''),
        partner: v.optional(v.string(), ''),
        requested_format: v.optional(v.string(), ''),
        supplied_format: v.optional(v.string(), ''),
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
      v.object({
        library: v.optional(v.string(), ''),
        op: v.optional(v.string(), ''),
        status: v.optional(v.string(), ''),
        printed: v.optional(v.string(), ''),
        reported: v.optional(v.string(), ''),
        partner: v.optional(v.string(), ''),
        requested_format: v.optional(v.string(), ''),
        supplied_format: v.optional(v.string(), ''),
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
            'application/json': { schema: resolver(v.object({})) },
            'application/xml': { schema: resolver(v.object({})) },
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
            'application/json': { schema: resolver(v.object({})) },
            'application/xml': { schema: resolver(v.object({})) },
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
