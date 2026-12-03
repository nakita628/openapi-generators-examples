import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const branchesHandler = new Hono()
  .get(
    '/branches',
    describeRoute({
      description: 'Gets a list of all `Branch` objects.',
      responses: {
        '200': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                type({
                  data: type(
                    type({
                      ATMAtBranch: type('boolean').describe(
                        'Indicated whether an ATM is at the branch',
                      ),
                      'AccessibilityTypes?': type(
                        "'AudioCashMachine' | 'AutomaticDoors' | 'ChairAccess' | 'DriveThru' | 'ExternalRamp' | 'InductionLoop' | 'InternalRamp' | 'LevelAccess' | 'LowerLevelCounter' | 'WheelchairAccess'",
                      ).describe('Information about the accessibility'),
                      Address: type({
                        'BuildingNumberOrName?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                          )
                          .describe(
                            'Number or Name that identifies the position of a building on a street',
                          ),
                        Country: type('string')
                          .and(/[A-Z]{2}/)
                          .describe('Nation with its own government'),
                        'CountrySubDivision?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                          )
                          .describe(
                            'Identifies a subdivision of a country such as state, region, county',
                          ),
                        'OptionalAddressField?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                          )
                          .describe('Directions for customers'),
                        'PostCode?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                          )
                          .describe(
                            'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail',
                          ),
                        'StreetName?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                          )
                          .describe('Name of a street or thoroughfare'),
                        'TownName?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                          )
                          .describe(
                            'Name of a built-up area, with defined boundaries, and a local government',
                          ),
                        '+': 'reject',
                      }).describe('Postal Address'),
                      'AlternatePhone?': type(
                        type({
                          'AlternateTelephoneNumber?': type('string')
                            .and(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/)
                            .describe(
                              'Collection of information that identifies a phone number, as defined by telecom services.',
                            ),
                          'AlternateTelephoneNumberDescription?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                            )
                            .describe('Description of the telephone number'),
                          '+': 'reject',
                        }).describe('Alternative Phone Number'),
                      ).array(),
                      'ArrivalTime?': type('string')
                        .and(
                          /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                        )
                        .describe('Time that the mobile branch is scheduled to arrive'),
                      'BranchDescription?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
                        )
                        .describe('Description of the branch'),
                      'BranchFacilitiesName?': type(
                        type(
                          "'BusinessITSupport' | 'CollectionLockers' | 'MeetingRooms' | 'Parking' | 'Wifi'",
                        ).describe('Information about branch facilities'),
                      )
                        .array()
                        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                        .describe('Information about branch facilities'),
                      BranchIdentification: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                        )
                        .describe(
                          'Unique and unambiguous identification of a retail branch of a financial institution',
                        ),
                      'BranchMediatedServiceName?': type(
                        type(
                          "'BureauDeChange' | 'BusinessCounter' | 'CardIssuanceFacility' | 'CounterServices' | 'DriveThru' | 'MortgageAdvisor' | 'NightSafe' | 'OnDemandCurrency' | 'PremierCounter' | 'VideoBanking' | 'WheelChairAccess'",
                        ).describe('Information about mediated branch facilities'),
                      )
                        .array()
                        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                        .describe('Information about mediated branch facilities'),
                      'BranchName?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                        )
                        .describe(
                          'Name by which a party is known and which is usually used to identify that party',
                        ),
                      'BranchOtherFacilities?': type(
                        type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                          )
                          .describe('maxLength 350 text'),
                      )
                        .array()
                        .describe('Any other facilities not mentioned in BranchFacilitiesName'),
                      'BranchOtherMediatedServices?': type(
                        type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                          )
                          .describe('maxLength 350 text'),
                      )
                        .array()
                        .describe('Mediated Services not described in BranchMediatedServiceName'),
                      'BranchOtherSelfServices?': type(
                        type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                          )
                          .describe('maxLength 350 text'),
                      )
                        .array()
                        .describe('Self Services not described in BranchSelfServeServiceName'),
                      'BranchPhoto?': type('string.url').describe('Image related to the branch'),
                      'BranchSelfServeServiceName?': type(
                        type
                          .enumerated(
                            'AccountVerificationService',
                            'AssistedServiceCounter',
                            'BusinessDepositTerminal',
                            'CashChequeDepositMachineCoin',
                            'CashChequeDepositMachineNoCoin',
                            'ExternalAtmAudio',
                            'ExternalAtmNoAudio',
                            'ExternalQuickServicePoint',
                            'InternalAtmAudio',
                            'InternalAtmNoAudio',
                            'InternalQuickServicePoint',
                            'LodgementDevice',
                            'OnlineBankingPoint',
                            'QuickDeposit',
                            'SaturdayCounterService',
                            'SelfServiceAccountOpening',
                            'StatementPrinter',
                          )
                          .describe('Information about self service branch services'),
                      )
                        .array()
                        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                      BranchType: type("'Physical' | 'Mobile'").describe(
                        'Information on the type of branch',
                      ),
                      CustomerSegment: type(
                        type(
                          "'Business' | 'Corporate' | 'Personal' | 'Premier' | 'Private' | 'Select' | 'SME' | 'Wealth'",
                        ).describe('Customer segment which the branch is able to service'),
                      )
                        .array()
                        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                        .describe('Customer segment which the branch is able to service'),
                      'DaysOfTheWeek?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                        )
                        .describe(
                          'Description on when the mobile branch is available. e.g. The weekend of Glastonbury festival; or Mondays and during the shrimp season also Wednesdays',
                        ),
                      'DepartureTime?': type('string')
                        .and(
                          /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                        )
                        .describe('Time that the mobile branch is scheduled to depart'),
                      'FaxNumber?': type(
                        type('string')
                          .and(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/)
                          .describe(
                            'Collection of information that identifies a phone number, as defined by telecom services.',
                          ),
                      )
                        .array()
                        .describe(
                          'Collection of information that identifies a FAX number, as defined by telecom services.',
                        ),
                      'GeographicLocation?': type({
                        Latitude: type('string')
                          .and(/^-?\d{1,3}\.\d{1,8}$/)
                          .describe('The Latitude measured in decimal format according to ISO 213'),
                        Longitude: type('string')
                          .and(/^-?\d{1,3}\.\d{1,8}$/)
                          .describe(
                            'The longitude measured in decimal format according to ISO 213',
                          ),
                        '+': 'reject',
                      }).describe('Geographic Coordinates'),
                      OpeningTimes: type(
                        type(
                          type({
                            ClosingTime: type('string')
                              .and(
                                /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                              )
                              .describe(
                                'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                              ),
                            OpeningDay: type(
                              "'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday' | 'Public and Bank Holiday'",
                            ).describe('Day of the week'),
                            OpeningTime: type('string')
                              .and(
                                /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                              )
                              .describe(
                                'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                              ),
                            'UnavailableFinishTime?': type('string')
                              .and(
                                /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                              )
                              .describe(
                                'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                              ),
                            'UnavailableStartTime?': type('string')
                              .and(
                                /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                              )
                              .describe(
                                'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                              ),
                          }),
                        ).array(),
                      )
                        .and(type('unknown[] >= 1'))
                        .describe('Branch Opening Times'),
                      Organisation: type({
                        Brand: type({
                          TrademarkID: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                            )
                            .describe(
                              'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                            ),
                          TrademarkIPOCode: type("'UK' | 'EU'").describe(
                            'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                          ),
                          '+': 'reject',
                        }).describe('Brand'),
                        ParentOrganisation: type({
                          'BIC?': type('string')
                            .and(/[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/)
                            .describe('The BIC from the organisation'),
                          'LEI?': type('string')
                            .and(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
                            .describe('The LEI ID of the organisation'),
                          OrganisationName: type({
                            LegalName: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                              )
                              .describe('Legal Name of the organisation'),
                            '+': 'reject',
                          }).describe('Organisation Name'),
                          '+': 'reject',
                        }).describe('Parent organisation'),
                        '+': 'reject',
                      }).describe('Organisation'),
                      'ParkingLocation?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe(
                          'Place where the mobile branch is located, such as between the news agent and the church.',
                        ),
                      'PlannedBranchClosure?': type(
                        type({
                          'EndDate?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe(
                              'Date when a branch is due to re-open following temporary closure',
                            ),
                          'StartDate?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe(
                              'Date when a branch is due to close temporarily or permanently',
                            ),
                          '+': 'reject',
                        }).describe('Planned branch closure'),
                      ).array(),
                      'StopName?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
                        )
                        .describe('Name of the stop of the mobile branch'),
                      TelephoneNumber: type('string')
                        .and(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/)
                        .describe(
                          'Collection of information that identifies a phone number, as defined by telecom services.',
                        ),
                      '+': 'reject',
                    }),
                  ).array(),
                  meta: type({
                    Agreement:
                      "'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions'",
                    LastUpdated: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    License: type("'https://www.openbanking.org.uk/open-licence'").describe(
                      'Open Banking License',
                    ),
                    TermsOfUse: type("'https://www.openbanking.org.uk/terms'").describe(
                      'Open Banking Terms of Use',
                    ),
                    TotalResults: 'number.integer',
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
              ),
            },
          },
          description: 'Successful response with a list of `Branch` data',
          headers: {
            'Cache-Control': {
              description: 'Describes how long this response can be cached',
              schema: { default: 'max-age=28800', type: 'string' },
            },
            Etag: {
              description: 'A unique ID identifying whether this resource has changed',
              schema: { type: 'string' },
            },
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { default: 'max-age=31536000', type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                type({
                  description: "'You have sent a request which could not be understood.'",
                  status: "'400'",
                  title: "'Bad request'",
                  '+': 'reject',
                }),
              ),
            },
          },
          description: 'You have sent a request which could not be understood.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '408': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                type({
                  description:
                    "'Your client has failed to submit a request, and a timeout has occurred.'",
                  status: "'408'",
                  title: "'Client timeout'",
                  '+': 'reject',
                }),
              ),
            },
          },
          description: 'Your client has failed to submit a request, and a timeout has occurred.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '429': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                type({
                  description: "'You have requested this resource too often. Slow down.'",
                  status: "'429'",
                  title: "'Too many requests'",
                  '+': 'reject',
                }),
              ),
            },
          },
          description: 'You have requested this resource too often. Slow down.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '500': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                type({
                  description:
                    "'An error occurred on the server. No further information is available.'",
                  status: "'500'",
                  title: "'Internal server error'",
                  '+': 'reject',
                }),
              ),
            },
          },
          description: 'An error occurred on the server. No further information is available.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '503': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                type({
                  description: "'The service is temporarily unavailable.'",
                  status: "'503'",
                  title: "'Service temporarily unavailable'",
                  '+': 'reject',
                }),
              ),
            },
          },
          description: 'The service is temporarily unavailable.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        default: {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                type({
                  description: type('string').describe('Further details describing the error'),
                  status: type('string').describe('This corresponds to the HTTP status code'),
                  title: type('string').describe('A short title of the type of error'),
                  '+': 'reject',
                }),
              ),
            },
          },
          description: 'A standard error response.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
      },
      tags: ['Branch'],
    }),
    validator('header', type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/branches',
    describeRoute({
      description: 'Gets header information on the current set of `Branch` data',
      responses: {
        default: {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': { schema: resolver(type({})) },
          },
          description: 'No response',
        },
      },
      tags: ['Branch'],
    }),
    validator('header', type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
