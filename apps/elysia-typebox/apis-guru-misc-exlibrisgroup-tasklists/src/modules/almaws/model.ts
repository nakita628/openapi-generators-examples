import { t, type UnwrapSchema } from 'elysia'

export const AlmawsModel = {
  getAlmawsV1TaskListsPrintoutsQuery: t.Object({
    letter: t.Optional(t.String({ default: 'ALL' })),
    status: t.Optional(t.String({ default: 'ALL' })),
    printer_id: t.Optional(t.String({ default: 'ALL' })),
    printout_id: t.Optional(t.String({ default: 'ALL' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: '10' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: '0' })),
  }),
  getAlmawsV1TaskListsPrintoutsResponse200: t.Object(
    {
      printout: t.Optional(
        t.Array(
          t.Object(
            {
              date: t.Optional(
                t.Date({
                  example: '2019-11-07T08:08:38.614Z',
                  description: 'The time that the letter has been send to the Printout Queue.',
                }),
              ),
              id: t.Optional(
                t.String({ example: '129313760000121', description: 'The printout id.' }),
              ),
              letter: t.Optional(
                t.String({
                  example: '<div> Welcome to...</div>',
                  description: 'Letter Html body.',
                }),
              ),
              link: t.Optional(t.String({ example: '' })),
              printer: t.Optional(
                t.Object(
                  {
                    desc: t.Optional(t.String({ example: 'printer name' })),
                    value: t.Optional(t.String({ example: 'Printout Queue.' })),
                  },
                  { description: 'The printer.' },
                ),
              ),
              printout: t.Optional(
                t.String({ example: 'Testing', description: 'The printout name.' }),
              ),
              size: t.Optional(
                t.String({ example: '3.6kb', description: 'The size of the letter.' }),
              ),
              source: t.Optional(
                t.String({
                  example: 'Implementor, Ex Libris',
                  description: 'The user who printed the letter.',
                }),
              ),
              status: t.Optional(
                t.Object(
                  {
                    desc: t.Optional(t.String({ example: 'Pending' })),
                    value: t.Optional(t.String({ example: 'Pending' })),
                  },
                  { description: 'Status of the printout (Pending/Printed/Canceled).' },
                ),
              ),
            },
            { description: 'Printout Object.' },
          ),
          { description: 'printout object.' },
        ),
      ),
      total_record_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: '',
          description: 'The total number of printouts.',
        }),
      ),
    },
    { description: 'A list of printouts.' },
  ),
  postAlmawsV1TaskListsPrintoutsQuery: t.Object({
    letter: t.Optional(t.String({ default: 'ALL' })),
    status: t.Optional(t.String({ default: 'ALL' })),
    printer_id: t.Optional(t.String({ default: 'ALL' })),
    printout_id: t.Optional(t.String({ default: 'ALL' })),
    op: t.String(),
  }),
  postAlmawsV1TaskListsPrintoutsResponse200: t.Unknown(),
  getAlmawsV1TaskListsPrintoutsPrintoutIdParams: t.Object({ printout_id: t.String() }),
  getAlmawsV1TaskListsPrintoutsPrintoutIdResponse200: t.Unknown(),
  postAlmawsV1TaskListsPrintoutsPrintoutIdParams: t.Object({ printout_id: t.String() }),
  postAlmawsV1TaskListsPrintoutsPrintoutIdQuery: t.Object({ op: t.String() }),
  postAlmawsV1TaskListsPrintoutsPrintoutIdResponse200: t.Unknown(),
  getAlmawsV1TaskListsRequestedResourcesQuery: t.Object({
    library: t.String(),
    circ_desk: t.String(),
    location: t.Optional(t.String({ default: '' })),
    order_by: t.Optional(t.String({ default: 'call_number' })),
    direction: t.Optional(t.String({ default: 'asc' })),
    pickup_inst: t.Optional(t.String({ default: '' })),
    reported: t.Optional(t.String({ default: '' })),
    printed: t.Optional(t.String({ default: '' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: '10' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: '0' })),
  }),
  getAlmawsV1TaskListsRequestedResourcesResponse200: t.Object(
    {
      requested_resource: t.Optional(
        t.Array(
          t.Object(
            {
              location: t.Optional(
                t.Object(
                  {
                    call_number: t.Optional(
                      t.String({
                        example: 'BD450 .T266 1989',
                        description: 'Call number of the item.',
                      }),
                    ),
                    copy: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            alternative_call_number: t.Optional(
                              t.String({ example: '', description: 'Alternative call number.' }),
                            ),
                            barcode: t.Optional(
                              t.String({
                                example: '38751000062809',
                                description: "The item's barcode.",
                              }),
                            ),
                            base_status: t.Optional(
                              t.Object(
                                {
                                  desc: t.Optional(t.String()),
                                  value: t.Optional(t.String({ example: '0' })),
                                },
                                { description: '' },
                              ),
                            ),
                            link: t.Optional(t.String({ example: '' })),
                            pid: t.Optional(
                              t.String({
                                example: '23321797470001021',
                                description: "The resource's pid.",
                              }),
                            ),
                            storage_location_id: t.Optional(
                              t.String({
                                example: '159111000',
                                description: "The item's storage location id.",
                              }),
                            ),
                          },
                          { description: 'Specific copy of resource in a specific location.' },
                        ),
                        { description: 'Copies of resource in a specific location.' },
                      ),
                    ),
                    holding_id: t.Optional(
                      t.Object(
                        {
                          link: t.Optional(t.String()),
                          value: t.Optional(t.String({ example: '22321797490001021' })),
                        },
                        {
                          description:
                            'Holding pid, a unique holding id that the resource is associated with.',
                        },
                      ),
                    ),
                    library: t.Optional(
                      t.Object(
                        {
                          desc: t.Optional(t.String()),
                          value: t.Optional(t.String({ example: 'TML' })),
                        },
                        {
                          description:
                            'Library of the requested resource. See [Get libraries API](https://developers.exlibrisgroup.com/alma/apis/conf/GET/gwPcGly021p29HpB7XTI4Dp4I8TKv6CAxBlD4LyRaVE=/37088dc9-c685-4641-bc7f-60b5ca7cabed).',
                        },
                      ),
                    ),
                    shelving_location: t.Optional(
                      t.String({ example: 'STACK', description: 'The location.' }),
                    ),
                  },
                  { description: 'Location of the requested resource.' },
                ),
              ),
              request: t.Optional(
                t.Array(
                  t.Object(
                    {
                      comment: t.Optional(
                        t.String({
                          example: 'your request is important to us',
                          description: 'The related note of the request.',
                        }),
                      ),
                      destination: t.Optional(
                        t.Object(
                          {
                            desc: t.Optional(t.String()),
                            value: t.Optional(t.String({ example: '' })),
                          },
                          {
                            description:
                              'The destination will be a library in most cases. However, it may at times be: A circulation desk (when the pickup location is a reading room) A Home/Office code, where the request is for personal delivery A Work Order department',
                          },
                        ),
                      ),
                      id: t.Optional(
                        t.String({
                          example: '1117421001021',
                          description: 'The identifier of the request in Alma.',
                        }),
                      ),
                      link: t.Optional(t.String({ example: '' })),
                      printed: t.Optional(
                        t.Boolean({
                          example: 'true',
                          description: 'Indication whether the request is printed.',
                        }),
                      ),
                      reported: t.Optional(
                        t.Boolean({
                          example: 'true',
                          description: 'Indication whether the request is reported.',
                        }),
                      ),
                      request_date: t.Optional(
                        t.Date({
                          example: '2015-05-05Z',
                          description: 'Deprecated - use request_time instead. The request date.',
                        }),
                      ),
                      request_sub_type: t.Optional(
                        t.Object(
                          {
                            desc: t.Optional(t.String()),
                            value: t.Optional(t.String({ example: '' })),
                          },
                          { description: 'The sub type of the request.' },
                        ),
                      ),
                      request_time: t.Optional(
                        t.Date({
                          example: '2013-11-12T14:59:59.000Z',
                          description:
                            'The creation date and exact time of the request. Output parameter.',
                        }),
                      ),
                      request_type: t.UnionEnum(
                        ['BOOKING', 'DIGITIZATION', 'HOLD', 'MOVE', 'WORK_ORDER'],
                        { description: '', default: undefined },
                      ),
                      requester: t.Optional(
                        t.Object(
                          {
                            desc: t.Optional(t.String()),
                            value: t.Optional(t.String({ example: 'John Smith' })),
                          },
                          { description: 'A description of the requester.' },
                        ),
                      ),
                    },
                    { description: 'Request object.' },
                  ),
                  { description: 'Requests for resource.' },
                ),
              ),
              resource_metadata: t.Optional(
                t.Object(
                  {
                    author: t.Optional(
                      t.String({
                        example: 'Taylor, Charles, 1931-',
                        description: 'An entity primarily responsible for making the resource.',
                      }),
                    ),
                    isbn: t.Optional(
                      t.String({ example: '0674824253 (alk. paper)', description: 'ISBN' }),
                    ),
                    issn: t.Optional(t.String({ example: '', description: 'ISSN' })),
                    mms_id: t.Optional(
                      t.Object(
                        {
                          link: t.Optional(t.String()),
                          value: t.Optional(t.String({ example: '99102122810001021' })),
                        },
                        {
                          description:
                            'The MMS id of the resource. See [GET BIB API](https://developers.exlibrisgroup.com/alma/apis/bibs/GET/gwPcGly021om4RTvtjbPleCklCGxeYAf3JPdiJpJhUA=/af2fb69d-64f4-42bc-bb05-d8a0ae56936e).',
                        },
                      ),
                    ),
                    publication_place: t.Optional(
                      t.String({
                        example: 'Cambridge, Mass. :',
                        description: 'Place of publication.',
                      }),
                    ),
                    publication_year: t.Optional(
                      t.String({
                        example: '1989',
                        description: 'The year associated with the publication of the resource.',
                      }),
                    ),
                    publisher: t.Optional(
                      t.String({
                        example: 'Harvard University',
                        description: 'An entity responsible for making the resource available.',
                      }),
                    ),
                    title: t.Optional(
                      t.String({
                        example:
                          'Sources of the self : the making of the modern identity / Charles Taylor.',
                        description: 'The resource title.',
                      }),
                    ),
                  },
                  { description: 'Metadata about the requested resource.' },
                ),
              ),
            },
            { description: 'Requested resource to be picked from the shelf.' },
          ),
          { description: 'Requested resource object.' },
        ),
      ),
      total_record_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: '',
          description: 'The total number of requested resources.',
        }),
      ),
    },
    { description: 'A list of requested resources.' },
  ),
  postAlmawsV1TaskListsRequestedResourcesQuery: t.Object({
    library: t.Optional(t.String({ default: '' })),
    circ_desk: t.Optional(t.String({ default: '' })),
    op: t.Optional(t.String({ default: '' })),
    location: t.Optional(t.String({ default: '' })),
    pickup_inst: t.Optional(t.String({ default: '' })),
    reported: t.Optional(t.String({ default: '' })),
    printed: t.Optional(t.String({ default: '' })),
  }),
  postAlmawsV1TaskListsRequestedResourcesResponse200: t.Unknown(),
  getAlmawsV1TaskListsRsLendingRequestsQuery: t.Object({
    library: t.Optional(t.String({ default: '' })),
    status: t.Optional(t.String({ default: '' })),
    printed: t.Optional(t.String({ default: '' })),
    reported: t.Optional(t.String({ default: '' })),
    partner: t.Optional(t.String({ default: '' })),
    requested_format: t.Optional(t.String({ default: '' })),
    supplied_format: t.Optional(t.String({ default: '' })),
  }),
  getAlmawsV1TaskListsRsLendingRequestsResponse200: t.Object(
    {
      total_record_count: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: '',
          description: 'The total number of resource sharing requests in the given list.',
        }),
      ),
      user_resource_sharing_request: t.Optional(
        t.Array(
          t.Object(
            {
              additional_barcode: t.Optional(
                t.Array(t.String({ example: '00023705571000021' }), {
                  description:
                    'List of additional barcodes. Note that the first one appears in the main barcode field.',
                }),
              ),
              additional_person_name: t.Optional(
                t.String({
                  example: 'John Smith',
                  description: 'The name of an additional contact.',
                }),
              ),
              agree_to_copyright_terms: t.Optional(
                t.Boolean({
                  example: 'true',
                  description:
                    'Indication whether the requester has agreed to the copyright terms. Mandatory for borrowing requests. Currently not relevant for lending requests.',
                }),
              ),
              allow_other_formats: t.Optional(
                t.Boolean({
                  example: 'true',
                  description:
                    'Indication whether other formats besides the value in format field are acceptable. Default is false.',
                }),
              ),
              author: t.Optional(
                t.String({
                  example: 'John Smith',
                  description: 'Author of the requested resource.',
                }),
              ),
              author_initials: t.Optional(
                t.String({
                  example: 'J.S',
                  description: 'Author initials of the requested resource.',
                }),
              ),
              barcode: t.Optional(
                t.String({
                  example: '00023705571000021',
                  description: 'Barcode of the requested resource.',
                }),
              ),
              bib_note: t.Optional(
                t.String({ example: '', description: 'The note of the bibliographic record.' }),
              ),
              call_number: t.Optional(
                t.String({
                  example: '1',
                  description:
                    'The call number of the book. Indicates the library shelf on which the books are located.',
                }),
              ),
              chapter: t.Optional(
                t.String({
                  example: '4',
                  description: 'The chapter number in the journal that contains the article.',
                }),
              ),
              chapter_author: t.Optional(
                t.String({
                  example: 'John Smith',
                  description: 'For a book chapter, the author of this chapter.',
                }),
              ),
              chapter_title: t.Optional(
                t.String({
                  example: 'Chapter title',
                  description: 'For a book chapter, the title of this chapter.',
                }),
              ),
              citation_type: t.Optional(
                t.Object(
                  { desc: t.Optional(t.String()), value: t.Optional(t.String({ example: 'BK' })) },
                  {
                    description:
                      "Type of the requested resource. For example, book or article. Mandatory for borrowing requests. Mandatory when creating a lending request unless mms_id is supplied. For borrowing requests, possible codes are listed in 'PhysicalReadingListCitationTypes' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API): BK / CR. For lending requests, possible codes are listed in PR_CitationType [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API): BOOK / JOURNAL.",
                  },
                ),
              ),
              copyright_status: t.Optional(
                t.Object(
                  {
                    desc: t.Optional(t.String()),
                    value: t.Optional(t.String({ example: 'APPROVED' })),
                  },
                  {
                    description:
                      "The copyright status of the request. Relevant if requested format is Digital, and 'rs_borrower_copyright_management' in customer parameters is true. Possible options are listed in 'ResourceSharingCopyrightsStatus' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API), default is generated per request. Relevant for GET, POST and PUT of borrowing requests, and GET of lending requests.",
                  },
                ),
              ),
              created_date: t.Optional(
                t.Date({ example: '2013-11-12Z', description: 'The request creation date.' }),
              ),
              created_time: t.Optional(
                t.Date({
                  example: '2019-12-18T14:36:48.659Z',
                  description: 'The request creation time.',
                }),
              ),
              doi: t.Optional(
                t.String({ example: '', description: 'The doi of the requested resource.' }),
              ),
              edition: t.Optional(
                t.String({ example: '1', description: 'The edition of the requested resource.' }),
              ),
              editor: t.Optional(
                t.String({
                  example: 'John Smith',
                  description:
                    'The editor of the book (typically used for books where chapters have different authors).',
                }),
              ),
              end_page: t.Optional(
                t.String({ example: '49', description: 'The end page of the requested resource.' }),
              ),
              external_id: t.Optional(
                t.String({
                  example: '12013330000874120',
                  description:
                    'External identifier of the resource sharing request. Mandatory when creating a lending request.',
                }),
              ),
              format: t.Optional(
                t.Object(
                  {
                    desc: t.Optional(t.String()),
                    value: t.Optional(t.String({ example: 'PHYSICAL' })),
                  },
                  {
                    description:
                      'Format of the resource requested. For example, physical or digital. Mandatory. Possible codes are listed in RequestFormats [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).',
                  },
                ),
              ),
              fund: t.Optional(
                t.Object(
                  { desc: t.Optional(t.String()), value: t.Optional(t.String({ example: '' })) },
                  { description: 'The code of the fund. Not relevant for lending requests.' },
                ),
              ),
              has_active_notes: t.Optional(
                t.Boolean({
                  example: 'false',
                  description: 'Indication whether the request has active notes. Output parameter.',
                }),
              ),
              isbn: t.Optional(
                t.String({
                  example: '0674824253 (alk. paper)',
                  description: 'ISBN of the requested resource.',
                }),
              ),
              issn: t.Optional(
                t.String({ example: '', description: 'ISSN of the requested resource.' }),
              ),
              issue: t.Optional(
                t.String({ example: '', description: 'The issue of the requested resource.' }),
              ),
              journal_title: t.Optional(
                t.String({
                  example: 'Journal title',
                  description: 'The title of the journal. Relevant when an article is requested.',
                }),
              ),
              last_interest_date: t.Optional(
                t.Date({
                  example: '2013-12-13Z',
                  description: 'Last date the request is needed. Optional.',
                }),
              ),
              last_modified_date: t.Optional(
                t.Date({
                  example: '2015-10-11Z',
                  description: 'Date by which the last change to the request was made.',
                }),
              ),
              last_modified_time: t.Optional(
                t.Date({
                  example: '2019-12-18T14:36:48.659Z',
                  description: 'Time by which the last change to the request was made.',
                }),
              ),
              lcc_number: t.Optional(
                t.String({
                  example: '102188800001',
                  description: 'The library of congress number of the book.',
                }),
              ),
              level_of_service: t.Optional(
                t.Object(
                  {
                    desc: t.Optional(t.String()),
                    value: t.Optional(t.String({ example: 'NORMAL_LOCAL' })),
                  },
                  {
                    description:
                      "The code of the resource sharing request Level of Service. Possible options are listed in 'LevelOfService' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API), default is generated per request.",
                  },
                ),
              ),
              lost_damaged_fee: t.Optional(t.Unknown()),
              maximum_fee: t.Optional(
                t.Number({
                  format: 'float',
                  example: '2000.0',
                  description:
                    'Maximum fee the user is willing to pay for the request. Currently not relevant for lending requests.',
                }),
              ),
              mms_id: t.Optional(
                t.String({
                  example: '9933745180101020',
                  description:
                    'MMS ID of the requested resource. Borrowing request: this is relevant after physical material has arrived. Lending request: if supplied when creating a request, the request will be attached to this bib record. See [GET BIB API](https://developers.exlibrisgroup.com/alma/apis/bibs/GET/gwPcGly021om4RTvtjbPleCklCGxeYAf3JPdiJpJhUA=/af2fb69d-64f4-42bc-bb05-d8a0ae56936e).',
                }),
              ),
              need_patron_info: t.Optional(
                t.Boolean({
                  example: 'true',
                  description:
                    'Indication whether patron information is needed. Not relevant for lending requests.',
                }),
              ),
              note: t.Optional(t.String({ example: '', description: 'General note.' })),
              oclc_number: t.Optional(
                t.String({ example: '100100100', description: 'The oclc number of the book.' }),
              ),
              other_standard_id: t.Optional(
                t.String({
                  example: '100100100',
                  description: 'The other standard id of the requested resource.',
                }),
              ),
              owner: t.Optional(
                t.String({
                  example: 'John Smith',
                  description:
                    'The resource sharing library code. See [Get libraries API](https://developers.exlibrisgroup.com/alma/apis/conf/GET/gwPcGly021p29HpB7XTI4Dp4I8TKv6CAxBlD4LyRaVE=/37088dc9-c685-4641-bc7f-60b5ca7cabed). Borrowing request: Optional. Used only when there are more than one resource sharing library defined for the user. Lending request: Mandatory.',
                }),
              ),
              pages: t.Optional(
                t.String({
                  example: '',
                  description: 'The relevant pages of the requested resource.',
                }),
              ),
              part: t.Optional(
                t.String({ example: '', description: 'The part of the requested resource.' }),
              ),
              partner: t.Optional(
                t.Object(
                  {
                    desc: t.Optional(t.String()),
                    value: t.Optional(t.String({ example: '10218885421021' })),
                  },
                  {
                    description:
                      'The code of the partner related to this request. See [Get partners API](https://developers.exlibrisgroup.com/alma/apis/partners/GET/gwPcGly021piAVNPLaef7suP1zfa6Lui/8883ef41-c3b8-4792-9ff8-cb6b729d6e07). Mandatory when creating a lending request.',
                  },
                ),
              ),
              pickup_location: t.Optional(
                t.Object(
                  { desc: t.Optional(t.String()), value: t.Optional(t.String({ example: 'ONL' })) },
                  {
                    description:
                      'The pickup library code where the resource will be delivered. Relevant and mandatory for physical format delivery Borrowing request. Optional for digital format. Not relevant for lending requests.',
                  },
                ),
              ),
              pickup_location_type: t.Optional(
                t.String({
                  example: 'LIBRARY',
                  description:
                    'The pickup location type. The pickup location type. Possible values are: LIBRARY, CIRCULATION_DESK.',
                }),
              ),
              place_of_publication: t.Optional(
                t.String({
                  example: 'Cambridge, Mass. :',
                  description: 'The publication place of the requested resource.',
                }),
              ),
              pmid: t.Optional(
                t.String({
                  example: '1284442031021',
                  description: 'The pmid of the requested resource.',
                }),
              ),
              preferred_send_method: t.Optional(
                t.Object(
                  {
                    desc: t.Optional(t.String()),
                    value: t.Optional(t.String({ example: 'ARIEL' })),
                  },
                  {
                    description:
                      "Preferred send method. Possible options are listed in 'ResourceSharingRequestSendMethod' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Currently not relevant for lending requests.",
                  },
                ),
              ),
              printed: t.Optional(
                t.Boolean({
                  example: 'true',
                  description:
                    'Indication whether the request is printed. Output parameter. Relevant for lending requests.',
                }),
              ),
              publisher: t.Optional(
                t.String({
                  example: 'John Smith',
                  description: 'Publisher of the requested resource.',
                }),
              ),
              reading_room: t.Optional(
                t.Object(
                  { desc: t.Optional(t.String()), value: t.Optional(t.String({ example: '' })) },
                  {
                    description:
                      'The code of the reading room where the item will be picked up. Mandatory when for_reading_room_only is true. Not relevant for lending requests.',
                  },
                ),
              ),
              receive_cost: t.Optional(t.Unknown()),
              remote_record_id: t.Optional(
                t.String({
                  example: '100100100',
                  description: 'The remote record id of the requested resource.',
                }),
              ),
              reported: t.Optional(
                t.Boolean({
                  example: 'false',
                  description:
                    'Indication whether the request is reported. Output parameter. Relevant for lending requests.',
                }),
              ),
              request_cost: t.Optional(t.Unknown()),
              request_id: t.Optional(
                t.String({
                  example: '1001966830001021',
                  description:
                    'Internal identifier of the resource sharing request in Alma, generated by Alma. Should be used in subsequent queries regarding the request.',
                }),
              ),
              requested_language: t.Optional(
                t.Object(
                  { desc: t.Optional(t.String()), value: t.Optional(t.String({ example: 'ml' })) },
                  {
                    description:
                      'The requested language for the resource sharing request. Possible codes are the enabled fields in ResourceSharingLanguages [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Default is null.',
                  },
                ),
              ),
              requested_media: t.Optional(
                t.String({
                  example: '1',
                  description:
                    "A description of the requested media. possible values are 1-7 (codes from request media code table), and the codes from 'AdditionalRequestedMedia' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). The valid values are according to the Requested media definition mapping table.",
                }),
              ),
              requester: t.Optional(
                t.Object(
                  {
                    desc: t.Optional(t.String()),
                    value: t.Optional(t.String({ example: 'Jane doe' })),
                  },
                  {
                    description:
                      'The primary identifier and full name of the requesting user. Relevant for borrowing requests. Not relevant for lending requests.',
                  },
                ),
              ),
              rs_note: t.Optional(
                t.Array(
                  t.Object(
                    {
                      content: t.Optional(
                        t.String({ example: '', description: "The note's text. Mandatory." }),
                      ),
                      created_by: t.Optional(
                        t.String({ example: '', description: 'The creator of the note.' }),
                      ),
                      created_date: t.Optional(
                        t.Date({
                          example: '2024-05-30Z',
                          description:
                            'The creation date of the note. Default is the current date.',
                        }),
                      ),
                    },
                    { description: 'Specific related note.' },
                  ),
                  { description: 'List of related notes that appear in the Notes tab in the UI..' },
                ),
              ),
              series_title_number: t.Optional(
                t.String({
                  example: '100',
                  description: 'The series title number of the requested resource.',
                }),
              ),
              shipping_cost: t.Optional(
                t.Object(
                  {
                    currency: t.Object(
                      {
                        desc: t.Optional(t.String()),
                        value: t.Optional(t.String({ example: 'USD' })),
                      },
                      {
                        description:
                          "The currency. Possible values are listed in 'Currency_CT' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).",
                      },
                    ),
                    sum: t.Number({
                      format: 'double',
                      example: '0.00',
                      description: 'The total sum.',
                    }),
                  },
                  { description: '' },
                ),
              ),
              source: t.Optional(
                t.String({ example: '', description: 'The source of the requested resource.' }),
              ),
              specific_edition: t.Optional(
                t.Boolean({
                  example: 'true',
                  description:
                    'Indication whether edition is used in ISO Protocol and in Locate process. Default is true. Relevant when a book is requested.',
                }),
              ),
              start_page: t.Optional(
                t.String({
                  example: '2',
                  description: 'The relevant start page of the requested resource.',
                }),
              ),
              status: t.Optional(
                t.Object(
                  {
                    desc: t.Optional(t.String()),
                    value: t.Optional(t.String({ example: 'ACTIVE' })),
                  },
                  {
                    description:
                      'The resource sharing request status. Borrowing request: Possible codes are listed in MandatoryBorrowingWorkflowSteps or OptionalBorrowingWorkflowSteps [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Lending request: Possible codes are listed in MandatoryLendingWorkflowSteps or OptionalLendingWorkflowSteps [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).',
                  },
                ),
              ),
              supplied_format: t.Optional(
                t.Object(
                  {
                    desc: t.Optional(t.String()),
                    value: t.Optional(t.String({ example: 'DIGITAL' })),
                  },
                  {
                    description:
                      'Format of the supplied item. For example, physical or digital. Possible codes are listed in RequestFormats [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Relevant only after the request is supplied.',
                  },
                ),
              ),
              text_email: t.Optional(
                t.String({
                  example: '',
                  description:
                    "Borrowing request: In use with alternative_address only. In use when sending in digital format. Lending request: Requester's Email.",
                }),
              ),
              text_postal_1: t.Optional(
                t.String({
                  example: '',
                  description:
                    'In use with alternative_address only. Not relevant for lending requests.',
                }),
              ),
              text_postal_2: t.Optional(
                t.String({
                  example: '',
                  description:
                    'In use with alternative_address only. Not relevant for lending requests.',
                }),
              ),
              text_postal_3: t.Optional(
                t.String({
                  example: '',
                  description:
                    'In use with alternative_address only. Not relevant for lending requests.',
                }),
              ),
              text_postal_4: t.Optional(
                t.String({
                  example: '',
                  description:
                    'In use with alternative_address only. Not relevant for lending requests.',
                }),
              ),
              title: t.Optional(
                t.String({
                  example: 'Harry Potter',
                  description:
                    'Title of the requested resource. Mandatory unless mms_id is supplied.',
                }),
              ),
              use_alternative_address: t.Optional(
                t.Boolean({
                  example: 'false',
                  description:
                    'An indication of whether the delivery should be to an alternative address. Default is false. Not relevant for lending requests.',
                }),
              ),
              user_request: t.Optional(
                t.Object(
                  { link: t.Optional(t.String()), value: t.Optional(t.String({ example: '' })) },
                  {
                    description:
                      "The request linked to the resource sharing request. Borrowing requests: this is the related user request. Lending requests: this is the move/digitization request (if exists). See [GET user's request API](https://developers.exlibrisgroup.com/alma/apis/users/GET/gwPcGly021r0XQMGAttqcPPFoLNxBoEZbQsUC/MWTX7aNWi0EYKYFUfYyI8KvpG73JPdiJpJhUA=/0aa8d36f-53d6-48ff-8996-485b90b103e4).",
                  },
                ),
              ),
              volume: t.Optional(
                t.String({
                  example: '10',
                  description: 'The volume number of the journal that contains the article.',
                }),
              ),
              willing_to_pay: t.Optional(
                t.Boolean({
                  example: 'false',
                  description:
                    'Indication whether patron is willing to pay. Currently not relevant for lending requests.',
                }),
              ),
              year: t.Optional(
                t.String({
                  example: '2010',
                  description: 'Publication date of the requested resource.',
                }),
              ),
            },
            { description: 'Resource sharing request Object.' },
          ),
          { description: 'UserResourceSharingRequest object.' },
        ),
      ),
    },
    { description: 'A list of resource sharing requests.' },
  ),
  postAlmawsV1TaskListsRsLendingRequestsQuery: t.Object({
    library: t.Optional(t.String({ default: '' })),
    op: t.Optional(t.String({ default: '' })),
    status: t.Optional(t.String({ default: '' })),
    printed: t.Optional(t.String({ default: '' })),
    reported: t.Optional(t.String({ default: '' })),
    partner: t.Optional(t.String({ default: '' })),
    requested_format: t.Optional(t.String({ default: '' })),
    supplied_format: t.Optional(t.String({ default: '' })),
  }),
  postAlmawsV1TaskListsRsLendingRequestsResponse200: t.Unknown(),
  getAlmawsV1TaskListsTestResponse200: t.Object({}),
  postAlmawsV1TaskListsTestResponse200: t.Object({}),
} as const

export type AlmawsModel = { [k in keyof typeof AlmawsModel]: UnwrapSchema<(typeof AlmawsModel)[k]> }
