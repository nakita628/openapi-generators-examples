import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getAtmsHandler = defineHandler({
  header: {
    '~standard': type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          ATMID: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
            .describe('ATM terminal device identification for the acquirer and the issuer'),
          ATMServices: type(
            type(
              type(
                "'Balance' | 'BillPayments' | 'CashDeposits' | 'CashWithdrawal' | 'CharityDonation' | 'ChequeBookRequest' | 'ChequeDeposits' | 'FastCash' | 'MiniStatement' | 'MobileBankingRegistration' | 'MobilePaymentRegistration' | 'MobilePhoneTopUp' | 'OrderStatement' | 'PINActivation' | 'PINChange'",
              ).describe('Information about ATM services'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe('Information about ATM services'),
          'AccessibilityTypes?': type(
            type(
              "'AudioCashMachine' | 'AutomaticDoors' | 'ChairAccess' | 'DriveThru' | 'ExternalRamp' | 'InductionLoop' | 'InternalRamp' | 'LevelAccess' | 'LowerLevelCounter' | 'WheelchairAccess'",
            ).describe('Information about the accessibility'),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe('Information about the accessibility'),
          'AdditionalATMServices?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('maxLength 350 text'),
          )
            .array()
            .describe('ATM Service Description'),
          Address: type({
            'BuildingNumberOrName?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Number or Name that identifies the position of a building on a street'),
            Country: type('string')
              .and(/[A-Z]{2}/)
              .describe('Nation with its own government'),
            'CountrySubDivision?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
              .describe('Identifies a subdivision of a country such as state, region, county'),
            'OptionalAddressField?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Directions for customers'),
            PostCode: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
              .describe(
                'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail',
              ),
            StreetName: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
              .describe('Name of a street or thoroughfare'),
            'TownName?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
              .describe('Name of a built-up area, with defined boundaries, and a local government'),
            '+': 'reject',
          }).describe('Postal Address'),
          'BranchIdentification?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
            .describe(
              'Unique and unambiguous identification of a retail branch of a financial institution',
            ),
          Currency: type(
            type(
              type('string')
                .and(/[A-Z]{3}/)
                .describe('Active or Historic Currency Code'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe('Defines currency type available for dispense'),
          GeographicLocation: type({
            Latitude: type('string')
              .and(/^-?\d{1,3}\.\d{1,8}$/)
              .describe('The Latitude measured in decimal format according to ISO 213'),
            Longitude: type('string')
              .and(/^-?\d{1,3}\.\d{1,8}$/)
              .describe('The longitude measured in decimal format according to ISO 213'),
            '+': 'reject',
          }).describe('Geographic Coordinates'),
          'LocationCategory?': type
            .enumerated(
              'Airport',
              'BankSpecialisedOutlet',
              'BranchExternal',
              'BranchInternal',
              'BranchLobby',
              'BureauDeChange',
              'CoachStation',
              'CommercialSpaceInternal',
              'ConvenienceStore',
              'ExhibitionCentre',
              'FactoryOrOffice',
              'FillingStation',
              'FinancialInstitution',
              'GovernmentOffice',
              'Hospital',
              'Hotel',
              'KioskPod',
              'LeisureCentre',
              'PleasurePark',
              'PublicHouse',
              'RailwayStation',
              'RemoteUnit',
              'RetailerDepartmentStore',
              'RetailerOutlet',
              'SeaportTerminal',
              'ServiceStation',
              'ShoppingCentreExternal',
              'ShoppingCentreInternal',
              'StorageDepot',
              'SupermarketExternal',
              'SupermarketInternal',
              'UndergroundRailwayStation',
              'UniversityOrCollege',
            )
            .describe('Indicates the environment of the ATM'),
          'MinimumValueDispensed?': type("'£5' | '£10' | '£20' | '£50' | '£100'").describe(
            'Minimum currency denominations usually available',
          ),
          Organisation: type({
            Brand: type({
              TrademarkID: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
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
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                  )
                  .describe('Legal Name of the organisation'),
                '+': 'reject',
              }).describe('Organisation Name'),
              '+': 'reject',
            }).describe('Parent organisation'),
            '+': 'reject',
          }).describe('Organisation'),
          'SiteID?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
            .describe('Site identifying code, where ATM is located'),
          'SiteName?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
            .describe('Site identifying name, where ATM is located'),
          SupportedLanguages: type(type(type('string').describe('must be ISO 693-2 codes')).array())
            .and(type('unknown[] >= 1'))
            .describe('Languages that the ATM supports'),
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
    })['~standard'],
  },
})

export const headAtmsHandler = defineHandler({
  header: {
    '~standard': type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })['~standard'],
  },
})

export const getBranchesHandler = defineHandler({
  header: {
    '~standard': type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          ATMAtBranch: type('boolean').describe('Indicated whether an ATM is at the branch'),
          'AccessibilityTypes?': type(
            "'AudioCashMachine' | 'AutomaticDoors' | 'ChairAccess' | 'DriveThru' | 'ExternalRamp' | 'InductionLoop' | 'InternalRamp' | 'LevelAccess' | 'LowerLevelCounter' | 'WheelchairAccess'",
          ).describe('Information about the accessibility'),
          Address: type({
            'BuildingNumberOrName?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Number or Name that identifies the position of a building on a street'),
            Country: type('string')
              .and(/[A-Z]{2}/)
              .describe('Nation with its own government'),
            'CountrySubDivision?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
              .describe('Identifies a subdivision of a country such as state, region, county'),
            'OptionalAddressField?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Directions for customers'),
            'PostCode?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
              .describe(
                'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail',
              ),
            'StreetName?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
              .describe('Name of a street or thoroughfare'),
            'TownName?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
              .describe('Name of a built-up area, with defined boundaries, and a local government'),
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
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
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
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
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
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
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
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
            .describe(
              'Name by which a party is known and which is usually used to identify that party',
            ),
          'BranchOtherFacilities?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('maxLength 350 text'),
          )
            .array()
            .describe('Any other facilities not mentioned in BranchFacilitiesName'),
          'BranchOtherMediatedServices?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('maxLength 350 text'),
          )
            .array()
            .describe('Mediated Services not described in BranchMediatedServiceName'),
          'BranchOtherSelfServices?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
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
          BranchType: type("'Physical' | 'Mobile'").describe('Information on the type of branch'),
          CustomerSegment: type(
            type(
              "'Business' | 'Corporate' | 'Personal' | 'Premier' | 'Private' | 'Select' | 'SME' | 'Wealth'",
            ).describe('Customer segment which the branch is able to service'),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe('Customer segment which the branch is able to service'),
          'DaysOfTheWeek?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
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
              .describe('The longitude measured in decimal format according to ISO 213'),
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
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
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
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                  )
                  .describe('Legal Name of the organisation'),
                '+': 'reject',
              }).describe('Organisation Name'),
              '+': 'reject',
            }).describe('Parent organisation'),
            '+': 'reject',
          }).describe('Organisation'),
          'ParkingLocation?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'Place where the mobile branch is located, such as between the news agent and the church.',
            ),
          'PlannedBranchClosure?': type(
            type({
              'EndDate?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Date when a branch is due to re-open following temporary closure'),
              'StartDate?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Date when a branch is due to close temporarily or permanently'),
              '+': 'reject',
            }).describe('Planned branch closure'),
          ).array(),
          'StopName?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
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
    })['~standard'],
  },
})

export const headBranchesHandler = defineHandler({
  header: {
    '~standard': type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })['~standard'],
  },
})

export const getBusinessCurrentAccountsHandler = defineHandler({
  header: {
    '~standard': type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          AccessChannels: type(
            type(
              type(
                "'ATM' | 'Branch' | 'BusinessCommercialCentre' | 'CallCentre' | 'MobileApps' | 'MobileBanking' | 'Online' | 'Phone' | 'Post' | 'PostOffice' | 'RelationshipManager' | 'Text'",
              ).describe('Channel'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Ways to interact with the bank when managing account'),
          Benefits: type({
            Benefit: type('boolean').describe('Describe  one or more benefits if they exist'),
            'BenefitGroup?': type(
              type({
                BenefitItem: type({
                  'BenefitDetail?': type(
                    type({
                      'BenefitDescription?': type('string').describe(
                        'A textual explanation of what the benefit is',
                      ),
                      'BenefitID?': type('string').describe(
                        'Unique benefit identifier per organisation',
                      ),
                      'BenefitName?': type('string').describe('The name of the benefit'),
                      'BenefitType?': type('string').describe(
                        'Type that represents the nature of the benefit',
                      ),
                      'BenefitValue?': type('string').describe(
                        'The value or values permissible for a specific benefit for an individual product representing a product characteristic',
                      ),
                      'Counter?': type('number.integer').describe(
                        'Counter for the criteria (e.g. number of DD)',
                      ),
                      'CriteriaType?': type(
                        type(
                          "'CashDeposit' | 'Deposit' | 'DirectDebit' | 'InitialDeposit' | 'InternetLogon' | 'MobileLogon' | 'RegularDeposit'",
                        ).describe(
                          'Criteria that is required in order to be eligible for the Benefit',
                        ),
                      ).array(),
                      'DefaultToAccounts?': type('boolean').describe(
                        'Is the benefit part of the default account',
                      ),
                      'MaximumCriteria?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Maximum amount for the criteria'),
                      'MinimumCriteria?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Minimum amount for the criteria'),
                      'PromotionEndDate?': type('string')
                        .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .describe(
                          'If the benefit is temporal the end date is when the benefit is no longer applicable',
                        ),
                      'PromotionStartDate?': type('string')
                        .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .describe(
                          'If the benefit is temporal the start date is when the benefit comes into effect',
                        ),
                      '+': 'reject',
                    }).describe('Benefit detail'),
                  ).array(),
                  'DateOfChange?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Date of the change if it refers to future terms'),
                  'LengthPromotionalInDays?': type('number.integer').describe(
                    'Describes the length if only a duration is given instead of a date in days',
                  ),
                  'StartPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the start date'),
                  'StopPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the end date'),
                  '+': 'reject',
                }).describe('Benefit Item'),
                'BenefitSubType?': type(
                  "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                ).describe('Benefit Subtype Code'),
                '+': 'reject',
              }).describe('Benefit Interest Group'),
            ).array(),
            '+': 'reject',
          }).describe('Benefit'),
          CAPricing: type(
            type(
              type({
                CAPricingItem: type({
                  'DateOfChange?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Date of the change if it refers to future terms'),
                  'ExchangeRateAdjustment?': type('string')
                    .and(/^-?\d{1,3}\.\d{1,4}$/)
                    .describe(
                      'The margin added, by certain card issuers, to the scheme rate in order to arrive at the exchange rate qouted as the reference exchange rate to the cardholder',
                    ),
                  'LengthPromotionalInDays?': type('number.integer').describe(
                    'Describes the length if only a duration is given instead of a date',
                  ),
                  'StartPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the start date'),
                  'StopPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the end date'),
                  '+': 'reject',
                }).describe('Card Pricing'),
                ProductState: type("'FutureMultipleTerms' | 'Promotional' | 'Regular'").describe(
                  'Describes if the offering is promotional or a description of a future state.',
                ),
                '+': 'reject',
              }).describe('Card Price'),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'CardNotes?': type('string').describe(
            'Optional additional notes to supplement the card details',
          ),
          CardType: type(
            type(
              type(
                "'BasicCard' | 'BusinessQuickLodgeCard' | 'Cashcard' | 'ContactlessCashcard' | 'ContactlessDebitMastercard' | 'ContactlessDebitVisa' | 'DebitMastercard' | 'VisaDebit' | 'DepositCard' | 'OperatorCard' | 'POCACard'",
              ).describe('Indicates the card scheme'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Card Type available'),
          CardWithdrawalLimit: type('string')
            .and(/^-?\d{1,10}\.\d{1,2}$/)
            .describe(
              'The daily Limit that a customer can get via the ATM. This describes the default limit rather than the maximum',
            ),
          ChequeBookAvailable: type('boolean').describe('Can a chequebook be issued'),
          Contactless: type('boolean').describe('Does the card issued have contactless facility'),
          CreditInterest: type({
            CreditCharged: type('boolean').describe(
              'Is credit paid to the account. The answer will be the condition of all other fields to be filled',
            ),
            'CreditInterestGroup?': type(
              type({
                CreditInterestItem: type({
                  'CalculationFrequency?': type(
                    "'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly' | 'Overnight'",
                  ).describe('How often is interest applied to account'),
                  'CalculationMethod?': type("'Banded' | 'Tiered' | 'Whole'").describe(
                    'Method for interest calculation',
                  ),
                  'DateOfChange?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Date of the change if it refers to future terms'),
                  'EndDate?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe(
                      'If interest is charged on a specific date range as end date (often used for promotion)',
                    ),
                  'FixedInterestLength?': type('number.integer').describe(
                    'Fixed interest length in days',
                  ),
                  'InterestNotes?': type('string').describe(
                    'Additional notes to supplement the interest details',
                  ),
                  'InterestRateType?': type("'Fixed' | 'Variable'").describe(
                    'Credit Interest Payment Rate Type',
                  ),
                  'InterestTiers?': type(
                    type({
                      'APRAERRate?': type('string')
                        .and(/^-?\d{1,3}\.\d{1,4}$/)
                        .describe('AER or APR Rate for comparison'),
                      'DailyChargeForMaximum?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Special charge on tiered overdraft'),
                      'DailyChargeForMinimum?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Special charge on tiered overdraft'),
                      'InterestTier?': type('string').describe('Identifier for the tier'),
                      'Rate?': type('string')
                        .and(/^-?\d{1,3}\.\d{1,4}$/)
                        .describe('Rate being paid by the bank (gross)'),
                      'RateComparisonType?': type(
                        "'APR' | 'AER' | 'Gross' | 'Net' | 'RepApr'",
                      ).describe('Rate Comparison Type'),
                      'TierValueMaximum?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
                        )
                        .describe('Max Value of interst tier'),
                      'TierValueMinimum?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Lower value of interest tier'),
                      '+': 'reject',
                    }).describe('Credit Interest Tiers'),
                  ).array(),
                  'LengthPromotionalInDays?': type('number.integer').describe(
                    'Describes the length if only a duration is given instead of a date',
                  ),
                  'PaymentMethod?': type(
                    "'Compound' | 'PayAway' | 'SelfCredit' | 'SimpleInterest'",
                  ).describe('Credit Interest Payment Method Code'),
                  'StartDate?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe(
                      'If interest is charged on a specific date range as start date (often used for promotion)',
                    ),
                  'StartPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the start date'),
                  'StopPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the end date'),
                  '+': 'reject',
                }).describe('Credit Interest item'),
                'InterestTierSubType?': type(
                  "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                ).describe(
                  'Describes if the offering is promotional, regular or a description of a future state',
                ),
                '+': 'reject',
              }).describe('Credit Interest Group'),
            ).array(),
            '+': 'reject',
          }).describe('Credit Interest'),
          CreditScoringPartOfAccountOpeningForGettingAnAccount: type('boolean').describe(
            'Indicates whether a credit check performed on an inquiry to open an account is submitted',
          ),
          'CreditScoringPartOfAccountOpeningForIDVerification?': type('boolean').describe(
            'Indicates whether a credit check is used to check the address of a potential new account holder',
          ),
          'CreditScoringPartOfAccountOpeningIDVerificationIsAHardOrSoftCreditScore?': type(
            type("'Hard' | 'Soft'").describe('Indicates the type of scoring'),
          ).array(),
          'CreditScoringPartOfAccountOpeningIDVerificationText?': type('string[]').describe(
            'Details on the specific credit scoring',
          ),
          'CreditScoringPartOfAccountOpeningIsAHardOrSoftCreditScore?': type(
            type("'Hard' | 'Soft'").describe('Indicates the type of scoring'),
          )
            .array()
            .describe('Describes the type of credit scoring'),
          'CreditScoringPartOfAccountOpeningText?': type('string').describe(
            'Details on the specific credit scoring',
          ),
          Currency: type(
            type(
              type('string')
                .and(/[A-Z]{3}/)
                .describe('Active or Historic Currency Code'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Currency of the Account. Default to GBP at present'),
          Eligibility: type({
            AgeRestricted: type('boolean').describe(
              "Indicates a customer's age is part of eligibility criteria",
            ),
            'AnnualBusinessTurnover?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Annual Business Turnover'),
            'AnnualBusinessTurnoverCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('Annual Business Turnover Currency'),
            Description: type('string').describe('One paragraph detailing the eligibility'),
            'EligibilityName?': type('string').describe(
              'Free text description, denotes non standard eligibilities not included in the code list',
            ),
            'EligibilityNotes?': type('string').describe(
              'Optional additional notes to supplement the eligibility conditions. Only used for very specific conditions',
            ),
            'EligibilityType?': type
              .enumerated(
                'AnyBusinessCustomer',
                'BusinessOnly',
                'CreditCard',
                'CreditScoring',
                'EmailAddress',
                'ExistingCustomers',
                'IdAndV',
                'Mortgage',
                'NoArrearsOnLoan',
                'NoCustomerInArrears',
                'NoOverOverdraftThirtyDays',
                'NoSoleUkAccountOrBankrupt',
                'NTB',
                'NTBBusiness',
                'SoleStudentAccount',
                'SoleUkAccount',
                'StudentsOnly',
                'TwoMonthsOfCourseStart',
                'UCASFulltimeTwoYears',
              )
              .describe('Eligibility type'),
            'IncomeCondition?': type('string').describe(
              'Stipulates any particular definition of income that applies to the income eligibility and/or method by which income must paid into the account (eg Salary DD)',
            ),
            IncomeTurnoverRelated: type('boolean').describe(
              'Indicates if eligibility linked to income',
            ),
            'MarketingEligibility?': type(
              type(
                "'ExistingCustomers' | 'NewCustomersOnly' | 'SwitchersOnly' | 'StartUp'",
              ).describe('Specific eligibility for marketing'),
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            'MaxNumberOfAccounts?': type('string').describe(
              'Maximum number of the same prodcut the customer may hold',
            ),
            'MaximumAge?': type('number.integer').describe(
              'Maximum age, in years, allowed to hold the account',
            ),
            'MaximumAgeToOpen?': type('number.integer').describe(
              'Maximum age, in years, to open an account',
            ),
            'MaximumOpeningAmount?': type('boolean').describe(
              'A maximum amount to be deposited at opening',
            ),
            'MinIncomeTurnoverPaidIntoAccount?': type('number.integer').describe(
              'Minimum Income Amount required to paid into the account',
            ),
            'MinimumAge?': type('number.integer').describe(
              'Minimum age, in years, required to hold an account',
            ),
            'MinimumDeposit?': type('boolean').describe(
              'A minimum deposit required to hold this account',
            ),
            'MinimumIncomeFrequency?': type(
              "'AcademicTerm' | 'HalfYearly' | 'Monthly' | 'Quarterly' | 'Weekly' | 'Yearly'",
            ).describe(
              'The frequency that the minimum mentioned before is deposited in the account. Yearly is very important for premium accounts',
            ),
            'MinimumIncomeTurnoverAmount?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Minimum income / Turnover required to hold the product'),
            'MinimumIncomeTurnoverCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('Minimum income / Turnover Currency'),
            'MinimumOperatingBalance?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Minimum Operating Balance'),
            'MinimumOperatingBalanceCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('Minimum Operating Balance currency'),
            'MinimumOperatingBalanceExists?': type('boolean').describe(
              'Is there a Minimum Operating Balance?',
            ),
            'OpeningDepositMaximumAmount?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Maximum Amount to be depositing at opening'),
            'OpeningDepositMaximumCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('The currency of the Minimum Amount to be depositing at opening'),
            'OpeningDepositMinimum?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Minimum Amount to be held on account'),
            'OpeningDepositMinimumCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('The currency of the Minimum Amount to be depositing at opening'),
            OtherFinancialHoldingRequired: type('boolean').describe(
              'Indicates that it is necessary to hold another product with the bank in order to be eligible for this product or feature',
            ),
            PreviousBankruptcy: type('boolean').describe(
              'Describes if a previous bankruptcy / insolvency disqualfies for this account Details in ELI-280',
            ),
            ResidencyRestricted: type('boolean').describe(
              "Indicates a customer's residency forms part of the eligibility criteria",
            ),
            'ResidencyRestrictedRegion?': type(
              "'UK' | 'EEA' | 'EU' | 'EFTA' | 'GB - ENG' | 'GB - NIR' | 'GB - SCT' | 'GB - WLS' | 'IRL'",
            ).describe(
              'Indicates a customer must be current resident of a geographic area/country',
            ),
            'SingleJointIncome?': type(
              "'Joint' | 'SoleIncome' | 'SoleOrJoint' | 'Turnover'",
            ).describe(
              'Minimum Income Source. For certain products a minimum income is required. This can be mandated as to the single income or to a joint income. This field describes this',
            ),
            ThirdSectorOrganisations: type('boolean').describe(
              'Is the product available to operate as a Clubs or Societies account?',
            ),
            '+': 'reject',
          }).describe('Eligibility'),
          'Feature?': type(
            type({
              'DateOfChange?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Date of the change if it refers to future terms'),
              ExistingFeature: type('boolean').describe(
                'Indicates whether the account has any feature',
              ),
              'FeatureDetails?': type(
                type({
                  'CriteriaType?': type('string').describe(
                    'Criteria that is required in order to be eligible for the feature',
                  ),
                  'DateOfChange?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Date of the change if it refers to future terms'),
                  'FeatureDescription?': type('string').describe(
                    'A textual explanation of what the feature',
                  ),
                  'FeatureName?': type('string').describe('The name of the feature'),
                  'FeatureSubType?': type(
                    "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                  ).describe(''),
                  'FeatureType?': type('string').describe(
                    'Type that represents the nature of the feature',
                  ),
                  'FeatureValue?': type('string').describe(
                    'The value or values permissible for a specific feature for an individual product representing a product characteristic',
                  ),
                  'LengthPromotionalInDays?': type('number.integer').describe(
                    'Describes the length if only a duration is given instead of a date',
                  ),
                  'StartPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the start date'),
                  'StopPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the end date'),
                }).describe('Feature Details'),
              )
                .array()
                .describe('Feature details'),
              'LengthPromotionalInDays?': type('number.integer').describe(
                'Describes the length if only a duration is given instead of a date',
              ),
              'ProductState?': type("'FutureMultipleTerms' | 'Promotional' | 'Regular'").describe(
                'Describes if the offering is promotional or a description of a future state.',
              ),
              'StartPromotionOrFutureTerms?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Describes the start date'),
              'StopPromotionOrFutureTerms?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Describes the end date'),
            }).describe('Account Features'),
          ).array(),
          FeesAndCharges: type(
            type(
              type({
                Fees: type({
                  'DateOfChange?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Date of the change if it refers to future terms'),
                  FeeDetails: type(
                    type(
                      type({
                        FeeDetail: type({
                          'DateOfChange?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Date of the change if it refers to future terms'),
                          FeeSubDetails: type({
                            'FeeAmount?': type('string')
                              .and(/^-?\d{1,10}\.\d{1,2}$/)
                              .describe('Fee in GBP'),
                            FeeFrequency: type
                              .enumerated(
                                'AcademicTerm',
                                'AccountClosing',
                                'AccountOpening',
                                'AtTimeOfLoanRepayment',
                                'ChargingPeriod',
                                'Daily',
                                'EveryFiveBusinessDays',
                                'Item',
                                'Monthly',
                                'OnAccountAnniversary',
                                'PerHour',
                                'PerOccurrence',
                                'PerSheet',
                                'PerTransactionAmount',
                                'PerTransactionPercentage',
                                'Quarterly',
                                'SixMonthly',
                                'StartOfLoan',
                                'StatementMonthly',
                                'Weekly',
                                'Yearly',
                              )
                              .describe('Triggering frequency of the fee'),
                            'FeeHigherTier?': type('number.integer').describe(
                              'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                            ),
                            'FeeLowerTier?': type('number.integer').describe(
                              'Lower occurrence / range boundary e.g. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                            ),
                            'FeeMax?': type('string')
                              .and(/^-?\d{1,10}\.\d{1,2}$/)
                              .describe('Fee in GBP'),
                            'FeeMin?': type('string')
                              .and(/^-?\d{1,10}\.\d{1,2}$/)
                              .describe('Fee in GBP'),
                            'FeeRate?': type('string')
                              .and(/^-?\d{1,3}\.\d{1,4}$/)
                              .describe('% Rate'),
                            'FeesAndChargesNotes?': type('string').describe(
                              'Supplementary information for fees and charges',
                            ),
                            Negotiable: type('boolean').describe(
                              'Indicates that this Fee Rate or Fee Amount is negotiable based on risk or other factor',
                            ),
                            'RepresentativeRate?': type('string')
                              .and(/^-?\d{1,3}\.\d{1,4}$/)
                              .describe('Representative Rate'),
                            '+': 'reject',
                          }).describe('Fee Sub Details'),
                          FeeType: type
                            .enumerated(
                              'Other',
                              'ATMDonation',
                              'ATMDeposATMPaidIn',
                              'ReportCertBalance',
                              'ATMAbroadConVisaCredit',
                              'ATMAbroadConVisaDebit',
                              'ATMCardnetEnvIn',
                              'ATMCashGroupATMCreditCard',
                              'ATMCashNonGroupATMCredittcard',
                              'ATMCashGroupATMDebitCard',
                              'ATMCashNonGroupATMDebitcard',
                              'ATMConGroupATM',
                              'ATMAbroad',
                              'ATMForeignCashDebCard',
                              'ATMAbroadGoldVisaDebit',
                              'ATMSpainCashCard',
                              'ATMSpainDebitCard',
                              'ATMSpainConversionDebitCard',
                              'ATMSpainConversionCashCard',
                              'ATMNonSterlingWithdrawal',
                              'ATMAbroadVisaCredit',
                              'ATMAbroadVisaDebit',
                              'ATMAbroadConVisaGoldDebit',
                              'ATMWidthdrawCash',
                              'BACSOnLineAncilliary',
                              'BACSBatch',
                              'BACSOnLineFile',
                              'BACSFileItem',
                              'BACSOnLineSetup ',
                              'BACSItem',
                              'BACSItemInterbranch',
                              'BACSBulkBatch',
                              'BACSOnLineOverlimit',
                              'BACSOnLinePayment',
                              'BACSRecallItem',
                              'BACSOnLineService',
                              'BACSBulkInternet',
                              'BACSTELDirDebSmartCard',
                              'BACSTELDirDebWebInit',
                              'BACSTELirDebWebInit',
                              'BACSTELDirDebOverlimit',
                              'BACSTELDirDebPayment',
                              'BACSTELDirDebService',
                              'BACSTELDirDebAncilliary',
                              'BACSDirectItemProfile',
                              'BACSTELAncilliary',
                              'BACSTELSmartCard',
                              'BACSTELFile',
                              'BACSTELSetup ',
                              'BACSTELOverlimit',
                              'BACSTELPayment',
                              'BACSTELService',
                              'CHAPSOutBranch',
                              'CHAPSCancellation',
                              'CHAPSOutOnlineDepositAcc',
                              'CHAPSIn',
                              'CHAPSOutInterBank',
                              'CHAPSInterBank',
                              'CHAPSOutPost',
                              'CHAPSOutInterBranch',
                              'CHAPSOut',
                              'CHAPSOutOnline',
                              'CHAPSandForeignPay',
                              'CHAPSOutManual',
                              'CardCardReplacement',
                              'DraftsCounter',
                              'DraftsBankers',
                              'DraftsIntlPayableAbroad',
                              'DraftsLostStolen',
                              'CardPersonalisedCard',
                              'DraftsIntlStoppedCancelled',
                              'EuroChqXLess',
                              'EuroChqXPlus',
                              'FPSOutFutureDated',
                              'FPSOutImmediate',
                              'FPSOut',
                              'FPSOutOwn',
                              'FPSInBranch',
                              'FPSUKPayUrgent',
                              'LegalArticlesReport',
                              'LegalSealing',
                              'LegalBondAndGuarantee',
                              'LegalCourtOrder',
                              'LegalCoSearch',
                              'LegalDepositAssignment',
                              'LegalGuaranteePrep',
                              'LegalLifePolicyPrepCo',
                              'LegalLifePolicyPrepPersonal',
                              'LegalPriorityPariPassu',
                              'LegalSubordinationAgreement',
                              'DirDebDirectDebitAdmin',
                              'DirDebDirectDebitCancel',
                              'IntlPayBIBForeignLimit',
                              'IntlPayCreditTransCust',
                              'IntlPayCreditTransNonCust',
                              'IntlPayUrgentPaymentForeign',
                              'IntlPayExpressMoneyMover',
                              'IntlPayEEAPayUrgent',
                              'IntlPayIrishPayUrgent',
                              'IntlPayEEAPay',
                              'IntlPayForeignIn1CPlus',
                              'IntlPayForeignPaymentInUKAcc',
                              'IntlPayForeignCharge',
                              'IntlPayForeignCancellation',
                              'IntlPayForeignStandardEUEuroBIC',
                              'IntlPayFXFeeRate',
                              'IntlPayForeignInternet',
                              'IntlPayForeign',
                              'IntlPayForeignInbound',
                              'IntlPayFXPaymentOut',
                              'IntlPayForeignInSub1C',
                              'IntlPayFXRate',
                              'IntlPayForeignStandardEUEuroNoBIC',
                              'IntlPayFXPaymentOutIR',
                              'IntlPayFXFee',
                              'IntlPayPurchaseNonSterling',
                              'IntlPayPostPaymentForeign',
                              'IntlPayPurchaseRateNonSterling',
                              'IntlPayPaymentTracing',
                              'IntlPayStandardMoneyMover',
                              'IntlPayMT101Transaction',
                              'IntlPayTransNonSterling',
                              'IntlPayTransRateNonSterling',
                              'IntlPayForeignUrgentEUEuroBIC',
                              'IntlPayForeignUrgentEUEuroNoBIC',
                              'IntlPayUrgentPaymentGroup',
                              'IntlPayUrgentPaymentUK',
                              'IntlPayUSAPayUrgent',
                              'IntlPayCurrencyPurchase',
                              'IntlPayWorldpayPayment',
                              'IntlPayCurrencyWithdraw',
                              'InvPayBankDetailsWrong',
                              'InvPayForeignBCNR',
                              'InvPayForeignRecall',
                              'InvGeneralInq',
                              'InvOldInstruction',
                              'InvPayPaymentRecall',
                              'InvPayReturnDebitXVLess',
                              'InvPayReturnDebitXVPlus',
                              'InvPayStopPayment',
                              'InvPayStandingOrdUnpaid',
                              'SafeKeepAccess',
                              'SafeKeepDeedMedium',
                              'SafeKeepingEnvelope',
                              'SafeKeepingInspection',
                              'SafeKeepingLargeItem',
                              'SafeKeepMultipleItems',
                              'SafeKeepingParcel',
                              'SafeKeepDeedSmall',
                              'SafeKeepOneItem',
                              'SafeKeepSafeCustody',
                              'LoanArrangementFeePC',
                              'LoanArrangement',
                              'LoanEarlyRepayment',
                              'LoanLatePayment',
                              'LoanSMEUnsecuredLoan',
                              'LoanTieredArrangement',
                              'NightSafeNightSafeBankOpen',
                              'NightSafeCreditSub5K',
                              'NightSafeNightSafe',
                              'NightSafeNightSafePaidIn',
                              'OverdraftAnnualReview',
                              'OverdraftTempOverdraft',
                              'OverdraftUnauthorisedBorrowing',
                              'POPostOfficeCounterCredit',
                              'POPostOfficeCashCredit',
                              'POPostOfficeCashOut',
                              'POPostOfficeWithdrawal',
                              'ChqBookTheftLossAllStopped',
                              'ChqIssuedCurrencyAcc',
                              'ChqCopy',
                              'ChqDraft',
                              'ChqIn',
                              'ChqDraftSterling',
                              'ChqOutIssued',
                              'ChqSpecialChqPresentation',
                              'ChqCounterCheque',
                              'ChqChequeswithStatement',
                              'ChqStopped',
                              'ChqTrans',
                              'ChqDraftFX',
                              'ChqForeignCourier',
                              'ChqForeignNegTenThou',
                              'ChqForeignNegHundred',
                              'ChequeForeignBankDivi',
                              'ChqForeignNegFiftyThou',
                              'ChqPensionCheque',
                              'ChequeForeignOtherDivi',
                              'ChqForeignNegFiveThou',
                              'ChqForeignNegMax',
                              'ChqForeignGBPMMDPlus',
                              'ChqGiftCheque',
                              'ChqCounterLodgement',
                              'ChqCashDropLodgement',
                              'ChqChequePhotocopy',
                              'ChqPostOfficeCredit',
                              'ChqPostOfficeChequeCollected',
                              'ChqChequeRetrieval',
                              'ChqReconcilliationPerTrans',
                              'ChqSpecialPresentationCount',
                              'ChqSpecialPresentationPTT',
                              'ChqUnpaidCharge',
                              'ChqUnpaidTransIn',
                              'ChqUnpaidTransOut',
                              'ChqUnpaidCheque',
                              'ReportAuditLetter',
                              'ReportFAXAdviceAdditional',
                              'ReportTelAdviceAdditional',
                              'ReportCreditHistory',
                              'ReportCertInterestDuplicate',
                              'ReportCertInterest',
                              'ReportCreditHistoryAdditionalInYear',
                              'ReportForeignStatusEnqElec',
                              'ReportForeignStatusEnq',
                              'ReportCashBackorInterestAnal',
                              'ReportStatementChqDaily',
                              'ReportStatementChqFortnightly',
                              'ReportStatementChqMonthly',
                              'ReportStatementChqWeekly',
                              'ReportStatementAndDiviChq',
                              'ReportReference',
                              'ReportReferralItem',
                              'ReportStatementByATM',
                              'ReportStatementByBranch',
                              'ReportStatementCopyRegular',
                              'ReportStatusEnquiry',
                              'ReportStatementFrequent',
                              'ReportStatementMonthly',
                              'ReportStatementCopy1',
                              'ReportStatementToBranch',
                              'ReportSMSTextMiniStatementorAlert',
                              'ReportStatementFortnightly',
                              'ReportSMSTextMiniStatementWoM',
                              'ReportSMSTextAlertBalance',
                              'ReportSMSTextAlert',
                              'ReportTaxCert',
                              'ReportWeeklyStatement',
                              'ReportTextMessageBanking',
                              'SEPACancellation',
                              'SEPABranch',
                              'SEPACredit',
                              'SEPADirectDebit',
                              'SEPAIn',
                              'SEPAEuro',
                              'SEPAOut',
                              'SEPAUnpaid',
                              'SEPAWinbitsAnnual Service',
                              'SEPAWinbitsTransaction',
                              'TransBillPaymentBranch',
                              'TransBillCollect',
                              'TransTelephoneBillPayment',
                              'TransBankPayment',
                              'TransBillPaymentTelephone',
                              'TransCorrespondentBankFee',
                              'TransCreditTransferUKDifferent',
                              'TransCreditTransferUKSame',
                              'TransCredit',
                              'TransCreditTransfer',
                              'TransBranchCredit',
                              'TransDebit',
                              'TransDebCardDeb',
                              'TransUKDirDeb',
                              'TransManualDeb',
                              'TransBuyForeignWithGBP',
                              'TransGoodValueReq',
                              'TransSWIFTOutUKForeign',
                              'TransInconpleteInstruction',
                              'TransManualEntries',
                              'TransManualTrans',
                              'TransNonSterling',
                              'TransPOSSaleForeign',
                              'TransPriPaymentPost',
                              'TransPOSSaleUK',
                              'TransReturnPayment',
                              'TransReconciliationPerTrans',
                              'TransStandingOrdAdmin',
                              'TransStandingOrd',
                              'TransStandingOrdManPay',
                              'TransTravellersChqOtherBank',
                              'TransTelBusiPriPaymentForeignToUKAcc',
                              'TransTeleItem',
                              'TransTelBusiPriPaymentToGrpAcc',
                              'TransTravellersChqRate',
                              'TransTransferExGroup',
                              'TransUnauthorisedPaidTrans',
                              'TransUrgentPaymentPostal',
                              'TransUnpaidTrans',
                              'TransTelBusiPriPaymentToNonGrpAcc',
                              'TransSWIFTOutNonEEASterling',
                              'AutoAutoCredit',
                              'AutoAutomatedEntries',
                              'AutoAutoCreditPhoneInet',
                              'AutoAutomatedTrans',
                              'AutoDebitCardCommercial',
                              'AutoFPSAutoCredit',
                              'VisaConvertAbroadForeign',
                              'VisaBureauDeChange',
                              'VisaTravellersChqorCurrency',
                              'OnlineInternetBillPayment',
                              'OnlineBusinessOnlineEuroPayment',
                              'OnlineBusinessOnlineUrgentEuroPayment',
                              'OnlineBusinessOnlineForeignPayment',
                              'OnlineInterbankTransfer',
                              'OnlineInterbankPerTransfer',
                              'OnlineInterbranchTransfer',
                              'OnlineInterbranchPerTransfer',
                              'OnlineSubscriptionMonthly',
                              'OnlineBankingPayment',
                              'OnlineBankingSubscription',
                              'OnlinePOSSale',
                              'OnlinePersonalCustAncillarys',
                              'OnlinePersonalCustService',
                              'OnlinePersonalCustOverlimits',
                              'OnlineReplacementCardReader',
                              'OnlinePersonalCustSetUp',
                              'OnlinePersonalCustTransaction',
                              'OnlinePaymentinGBPtoUK',
                              'OnlineUrgentPayment',
                              'OnlinePaymentinUSDtoUS',
                              'OnlineBulkDirectDebSterling',
                              'ForeignChqSent',
                              'ForeignChqSelf',
                              'ForeignChqEncashment',
                              'ForeignFXInwardsCust',
                              'ForeignFXTransfersROI',
                              'ForeignFXForwardTrans',
                              'ForeignFXTransfersBOI',
                              'ForeignExMaintenance',
                              'ForeignFXInwardsNonCust',
                              'ForeignFXOutwards',
                              'ForeignPurchase',
                              'ForeignStatusRep',
                              'ForeignChqDraft',
                              'ForeignChqCLess',
                              'ForeignChqMLess',
                              'ForeignChqOther',
                              'ForeignChqMPlus',
                              'ForeignChqCCC',
                              'ServiceCAccountFee',
                              'ServiceCAccountFeeMonthly',
                              'ServiceCAccountFeeQuarterly',
                              'ServiceCBalanceHandling',
                              'ServiceCFixedTariff',
                              'ServiceCBusiDepAccBreakage',
                              'ServiceCMonitorDaily',
                              'ServiceCManagementFee',
                              'ServiceCMinimumMonthlyFee',
                              'ServiceCMonitorMonthly',
                              'ServiceCMonitorWeekly',
                              'ServiceCSecurityFee',
                              'ServiceCMT940AccountFirst',
                              'ServiceCMT940AccountSubsequent',
                              'ServiceCOther',
                              'CounterCoinHandling',
                              'CounterCashIn',
                              'CounterCashInNotUs',
                              'CounterCashOut',
                              'CounterCashX',
                              'CounterForeignCashMax',
                              'CounterForeignNoteHandling',
                              'CounterForeignCashOut',
                              'CounterCashFeeRate',
                              'CounterForeignCashOutTx',
                              'CounterCounterLodgement',
                              'CounterCashDropLodgement',
                              'CounterNotesLodged',
                              'CounterNotesOut',
                              'CounterCashInOwn',
                              'CounterPaidTrans',
                              'CounterCashFeePercent',
                            )
                            .describe('A description of the Fee type'),
                          'LengthPromotionalInDays?': type('number.integer').describe(
                            'Describes the length if only a duration is given instead of a date',
                          ),
                          'Other?': type('string').describe('Describe other fee type'),
                          'StartPromotionOrFutureTerms?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Describes the start date'),
                          'StopPromotionOrFutureTerms?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Describes the end date'),
                          '+': 'reject',
                        }).describe('Fee Detail'),
                        FeeSubType: type(
                          "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                        ).describe('Fee Sub Type code'),
                        '+': 'reject',
                      }).describe('Fee Details'),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                  'FeeHigherTier?': type('number.integer').describe(
                    'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                  ),
                  'FeeLowerTier?': type('number.integer').describe(
                    'Lower occurrence / range boundary e.g.. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                  ),
                  'LengthPromotionalInDays?': type('number.integer').describe(
                    'Describes the length if only a duration is given instead of a date',
                  ),
                  'StartPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the start date'),
                  'StopPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the end date'),
                  '+': 'reject',
                }).describe('Fees'),
                ProductState: type("'FutureMultipleTerms' | 'Promotional' | 'Regular'").describe(
                  'Describes if the offering is promotional or a description of a future state.',
                ),
                '+': 'reject',
              }).describe('Fees And Charges'),
            ).array(),
          ).and(type('unknown[] >= 1')),
          InternationalPaymentsSupported: type('boolean').describe(
            'Indicates that the account supports international payments',
          ),
          'MaximumMonthlyCharge?': type('string')
            .and(/^-?\d{1,10}\.\d{1,2}$/)
            .describe('The maximum Relevant Charges that could accrue'),
          'MobileWallet?': type(
            type(
              "'AndroidPay' | 'ApplePay' | 'IssuerMobileApp' | 'MobileBankingApp' | 'Other' | 'PayM' | 'SamsungPay' | 'VodafoneWallet'",
            ).describe(
              'Mobile wallet supported by this product. A mobile wallet being any electronic device that allows an individual to make electronic commerce transactions',
            ),
          )
            .array()
            .describe(
              'Mobile wallet supported by this product. A mobile wallet being any electronic device that allows an individual to make electronic commerce transactions',
            ),
          Organisation: type({
            Brand: type({
              TrademarkID: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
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
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                  )
                  .describe('Legal Name of the organisation'),
                '+': 'reject',
              }).describe('Organisation Name'),
              '+': 'reject',
            }).describe('Parent organisation'),
            '+': 'reject',
          }).describe('Organisation'),
          'Overdraft?': type(
            type({
              'DateOfChange?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Date of the change if it refers to future terms'),
              'FeeChargeNegotiableIndicator?': type("'No' | 'Yes'").describe(
                'Fee Charge negotiable Indicator',
              ),
              'FeesAndCharges?': type(
                type({
                  'FeeChargeAmount?': type('string')
                    .and(/^-?\d{1,10}\.\d{1,2}$/)
                    .describe('Charge applied to tier'),
                  'FeeChargeApplicationFrequency?': type(
                    "'AcademicTerm' | 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly' | 'Overnight' | 'Other'",
                  ).describe('Frequency with which the rate, or amount is charged'),
                  'FeeChargeCalculationFrequency?': type(
                    "'AcademicTerm' | 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly' | 'Overnight' | 'Other'",
                  ).describe('Frequency with which the rate, or amount is calculated'),
                  'FeeChargeOtherApplicationFrequency?': type({
                    'Code?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                      )
                      .describe(
                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                      ),
                    'Description?': type('string').describe(
                      "Description for 'Other' code set value applicable to specified attribute",
                    ),
                    'Name?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe("Name of 'Other' code set value applicable to specified attribute"),
                    '+': 'reject',
                  }).describe('Other Code Type'),
                  'FeeChargeOtherCalculationFrequency?': type({
                    'Code?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                      )
                      .describe(
                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                      ),
                    'Description?': type('string').describe(
                      "Description for 'Other' code set value applicable to specified attribute",
                    ),
                    'Name?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe("Name of 'Other' code set value applicable to specified attribute"),
                    '+': 'reject',
                  }).describe('Other Code Type'),
                  'FeeChargeOtherType?': type({
                    'Code?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                      )
                      .describe(
                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                      ),
                    'Description?': type('string').describe(
                      "Description for 'Other' code set value applicable to specified attribute",
                    ),
                    'Name?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe("Name of 'Other' code set value applicable to specified attribute"),
                    '+': 'reject',
                  }).describe('Other Code Type'),
                  'FeeChargeRate?': type('string')
                    .and(/^-?\d{1,3}\.\d{1,4}$/)
                    .describe('Fee charge rate applied to tier'),
                  'FeeChargeRateOtherType?': type({
                    'Code?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                      )
                      .describe(
                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                      ),
                    'Description?': type('string').describe(
                      "Description for 'Other' code set value applicable to specified attribute",
                    ),
                    'Name?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe("Name of 'Other' code set value applicable to specified attribute"),
                    '+': 'reject',
                  }).describe('Other Code Type'),
                  'FeeChargeRateType?': type("'Gross' | 'Net' | 'Other'").describe(
                    'Rate type other than EAR',
                  ),
                  FeeChargeType: type(
                    "'Periodic' | 'Minimum' | 'Maximum' | 'Setup' | 'Review' | 'Renewal' | 'MinimumSetup' | 'MaximumSetup' | 'Total' | 'Item' | 'EmergencyLending' | 'Other'",
                  ).describe('Type of fee or charge'),
                  '+': 'reject',
                }).describe('Overdraft Fees Charges'),
              ).array(),
              'LengthPromotionalInDays?': type('number.integer').describe(
                'Describes the length if only a duration is given instead of a date',
              ),
              'MaximumMonthlyOverdraftCharge?': type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe('Maximum Monthly Charge (MMC) for Overdraft fee and charges.'),
              'Notes?': type('string').describe('Notes on the overdraft'),
              'OverdraftProductState?': type(
                "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
              ).describe(
                'Describes if the offering is promotional or a description of a future state.',
              ),
              'OverdraftTierBandSet?': type(
                type({
                  'ArrangementOtherType?': type({
                    'Code?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                      )
                      .describe(
                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                      ),
                    'Description?': type('string').describe(
                      "Description for 'Other' code set value applicable to specified attribute",
                    ),
                    'Name?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe("Name of 'Other' code set value applicable to specified attribute"),
                    '+': 'reject',
                  }).describe('Other Code Type'),
                  ArrangementType: type("'Unarranged' | 'Arranged' | 'Other'").describe(
                    'Defines the arrangement of the overdraft',
                  ),
                  'BufferAmount?': type('string')
                    .and(/^-?\d{1,10}\.\d{1,2}$/)
                    .describe('Amount on overdraft that is prearranged'),
                  CMADefinedIndicator: type('boolean').describe(
                    'describes that the tiers and bands are set by the CMA order, as opposed to be set by the banks',
                  ),
                  'EAR?': type('string')
                    .and(/^-?\d{1,3}\.\d{1,4}$/)
                    .describe('EAR of the Overdraft Set'),
                  'FeesAndCharges?': type(
                    type({
                      'FeeChargeAmount?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Charge applied to tier'),
                      'FeeChargeApplicationFrequency?': type(
                        "'AcademicTerm' | 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly' | 'Overnight' | 'Other'",
                      ).describe('Frequency with which the rate, or amount is charged'),
                      'FeeChargeCalculationFrequency?': type(
                        "'AcademicTerm' | 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly' | 'Overnight' | 'Other'",
                      ).describe('Frequency with which the rate, or amount is calculated'),
                      'FeeChargeOtherApplicationFrequency?': type({
                        'Code?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                          )
                          .describe(
                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                          ),
                        'Description?': type('string').describe(
                          "Description for 'Other' code set value applicable to specified attribute",
                        ),
                        'Name?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                          )
                          .describe(
                            "Name of 'Other' code set value applicable to specified attribute",
                          ),
                        '+': 'reject',
                      }).describe('Other Code Type'),
                      'FeeChargeOtherCalculationFrequency?': type({
                        'Code?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                          )
                          .describe(
                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                          ),
                        'Description?': type('string').describe(
                          "Description for 'Other' code set value applicable to specified attribute",
                        ),
                        'Name?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                          )
                          .describe(
                            "Name of 'Other' code set value applicable to specified attribute",
                          ),
                        '+': 'reject',
                      }).describe('Other Code Type'),
                      'FeeChargeOtherType?': type({
                        'Code?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                          )
                          .describe(
                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                          ),
                        'Description?': type('string').describe(
                          "Description for 'Other' code set value applicable to specified attribute",
                        ),
                        'Name?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                          )
                          .describe(
                            "Name of 'Other' code set value applicable to specified attribute",
                          ),
                        '+': 'reject',
                      }).describe('Other Code Type'),
                      'FeeChargeRate?': type('string')
                        .and(/^-?\d{1,3}\.\d{1,4}$/)
                        .describe('Fee charge rate applied to tier'),
                      'FeeChargeRateOtherType?': type({
                        'Code?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                          )
                          .describe(
                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                          ),
                        'Description?': type('string').describe(
                          "Description for 'Other' code set value applicable to specified attribute",
                        ),
                        'Name?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                          )
                          .describe(
                            "Name of 'Other' code set value applicable to specified attribute",
                          ),
                        '+': 'reject',
                      }).describe('Other Code Type'),
                      'FeeChargeRateType?': type("'Gross' | 'Net' | 'Other'").describe(
                        'Rate type other than EAR',
                      ),
                      FeeChargeType: type(
                        "'Periodic' | 'Minimum' | 'Maximum' | 'Setup' | 'Review' | 'Renewal' | 'MinimumSetup' | 'MaximumSetup' | 'Total' | 'Item' | 'EmergencyLending' | 'Other'",
                      ).describe('Type of fee or charge'),
                      '+': 'reject',
                    }).describe('Overdraft Fees Charges'),
                  )
                    .array()
                    .describe('Type of fee or charge'),
                  'Notes?': type('string').describe('Notes on the Overdraft'),
                  'OverdraftTierBand?': type(
                    type({
                      'EAR?': type('string')
                        .and(/^-?\d{1,3}\.\d{1,4}$/)
                        .describe('EAR of the Tier'),
                      'FeesAndCharges?': type(
                        type({
                          'FeeChargeAmount?': type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe('Charge applied to tier'),
                          'FeeChargeApplicationFrequency?': type(
                            "'AcademicTerm' | 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly' | 'Overnight' | 'Other'",
                          ).describe('Frequency with which the rate, or amount is charged'),
                          'FeeChargeCalculationFrequency?': type(
                            "'AcademicTerm' | 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly' | 'Overnight' | 'Other'",
                          ).describe('Frequency with which the rate, or amount is calculated'),
                          'FeeChargeOtherApplicationFrequency?': type({
                            'Code?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                              )
                              .describe(
                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                              ),
                            'Description?': type('string').describe(
                              "Description for 'Other' code set value applicable to specified attribute",
                            ),
                            'Name?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                              )
                              .describe(
                                "Name of 'Other' code set value applicable to specified attribute",
                              ),
                            '+': 'reject',
                          }).describe('Other Code Type'),
                          'FeeChargeOtherCalculationFrequency?': type({
                            'Code?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                              )
                              .describe(
                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                              ),
                            'Description?': type('string').describe(
                              "Description for 'Other' code set value applicable to specified attribute",
                            ),
                            'Name?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                              )
                              .describe(
                                "Name of 'Other' code set value applicable to specified attribute",
                              ),
                            '+': 'reject',
                          }).describe('Other Code Type'),
                          'FeeChargeOtherType?': type({
                            'Code?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                              )
                              .describe(
                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                              ),
                            'Description?': type('string').describe(
                              "Description for 'Other' code set value applicable to specified attribute",
                            ),
                            'Name?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                              )
                              .describe(
                                "Name of 'Other' code set value applicable to specified attribute",
                              ),
                            '+': 'reject',
                          }).describe('Other Code Type'),
                          'FeeChargeRate?': type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe('Fee charge rate applied to tier'),
                          'FeeChargeRateOtherType?': type({
                            'Code?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                              )
                              .describe(
                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                              ),
                            'Description?': type('string').describe(
                              "Description for 'Other' code set value applicable to specified attribute",
                            ),
                            'Name?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                              )
                              .describe(
                                "Name of 'Other' code set value applicable to specified attribute",
                              ),
                            '+': 'reject',
                          }).describe('Other Code Type'),
                          'FeeChargeRateType?': type("'Gross' | 'Net' | 'Other'").describe(
                            'Rate type other than EAR',
                          ),
                          FeeChargeType: type(
                            "'Periodic' | 'Minimum' | 'Maximum' | 'Setup' | 'Review' | 'Renewal' | 'MinimumSetup' | 'MaximumSetup' | 'Total' | 'Item' | 'EmergencyLending' | 'Other'",
                          ).describe('Type of fee or charge'),
                          '+': 'reject',
                        }).describe('Overdraft Fees Charges'),
                      )
                        .array()
                        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                      'Notes?': type('string').describe('Notes on the Overdraft'),
                      'TierBandIdentification?': type('string').describe(
                        'Identification of the tier or band',
                      ),
                      TierValueMaximum: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
                        )
                        .describe('Maximum value of the tier'),
                      TierValueMinimum: type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Minimum value of the tier'),
                      '+': 'reject',
                    }).describe('Tiers'),
                  ).array(),
                  'TierBandSetIdentification?': type('string').describe(
                    'Identification of the set of tiers or bands',
                  ),
                  '+': 'reject',
                }).describe('Tier Bandset'),
              )
                .array()
                .describe('Overdraft Tier Band Set'),
              'OverdraftType?': type("'Committed' | 'OnDemand'").describe(
                'Defines if the overdraft facility is committed ',
              ),
              'StartPromotionOrFutureTerms?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Describes the start date'),
              'StopPromotionOrFutureTerms?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Describes the end date'),
              'Term?': type('string').describe(
                'The duration of the overdraft, if it is non permanent',
              ),
              '+': 'reject',
            }).describe('Overdraft'),
          ).array(),
          OverdraftOffered: type('boolean').describe(
            'Indicates whether an overdraft offered for this account',
          ),
          ProductDescription: type('string').describe(
            'Description of the product provided by the parent organisation',
          ),
          ProductIdentifier: type('string').describe(
            'Identifier within the parent organisation for the product. Must be unique in the organisation',
          ),
          'ProductName?': type('string').describe(
            'The name of the product used for marketing purposes from a customer perspective. i.e. what the customer would recognise',
          ),
          ProductSegment: type(
            type(
              type(
                "'Basic' | 'Business' | 'General' | 'Graduate' | 'International' | 'Packaged' | 'Personal' | 'Premium' | 'Reward' | 'SME' | 'Student' | 'YoungAdult' | 'Youth'",
              ).describe('Marketing or industry segment that the product is designed for'),
            ).array(),
          ).and(type('unknown[] >= 1')),
          ProductType: type("'BCA'").describe('Descriptive code for the product category'),
          ProductURL: type('string.url[]')
            .and(type('unknown[] >= 1'))
            .describe(
              'URL provided by the organisation which redirects to the product (on live products only). There might be more than one product at a given URL',
            ),
          TsandCs: type('string[]')
            .and(type('unknown[] >= 1'))
            .describe(
              'URL provided by the parent organisation which redirects to the current T&Cs',
            ),
        }).describe('Business current account'),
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
    })['~standard'],
  },
})

export const headBusinessCurrentAccountsHandler = defineHandler({
  header: {
    '~standard': type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })['~standard'],
  },
})

export const getCommercialCreditCardsHandler = defineHandler({
  header: {
    '~standard': type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          Benefits: type({
            Benefit: type('boolean').describe('Describe  one or more benefits if they exist'),
            'BenefitGroup?': type(
              type({
                BenefitItem: type({
                  'BenefitDetail?': type(
                    type({
                      'BenefitDescription?': type('string').describe(
                        'A textual explanation of what the benefit is',
                      ),
                      'BenefitID?': type('string').describe(
                        'Unique benefit identifier per organisation',
                      ),
                      'BenefitName?': type('string').describe('The name of the benefit'),
                      'BenefitType?': type('string').describe(
                        'Type that represents the nature of the benefit',
                      ),
                      'BenefitValue?': type('string').describe(
                        'The value or values permissible for a specific benefit for an individual product representing a product characteristic',
                      ),
                      'Counter?': type('number.integer').describe(
                        'Counter for the criteria (e.g. number of DD)',
                      ),
                      'CriteriaType?': type(
                        type(
                          "'CashDeposit' | 'Deposit' | 'DirectDebit' | 'InitialDeposit' | 'InternetLogon' | 'MobileLogon' | 'RegularDeposit'",
                        ).describe(
                          'Criteria that is required in order to be eligible for the Benefit',
                        ),
                      ).array(),
                      'DefaultToAccounts?': type('boolean').describe(
                        'Is the benefit part of the default account',
                      ),
                      'MaximumCriteria?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Maximum amount for the criteria'),
                      'MinimumCriteria?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Minimum amount for the criteria'),
                      'PromotionEndDate?': type('string')
                        .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .describe(
                          'If the benefit is temporal the end date is when the benefit is no longer applicable',
                        ),
                      'PromotionStartDate?': type('string')
                        .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .describe(
                          'If the benefit is temporal the start date is when the benefit comes into effect',
                        ),
                      '+': 'reject',
                    }).describe('Benefit detail'),
                  ).array(),
                  'DateOfChange?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Date of the change if it refers to future terms'),
                  'LengthPromotionalInDays?': type('number.integer').describe(
                    'Describes the length if only a duration is given instead of a date in days',
                  ),
                  'StartPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the start date'),
                  'StopPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the end date'),
                  '+': 'reject',
                }).describe('Benefit Item'),
                'BenefitSubType?': type(
                  "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                ).describe('Benefit Subtype Code'),
                '+': 'reject',
              }).describe('Benefit Interest Group'),
            ).array(),
            '+': 'reject',
          }).describe('Benefit'),
          Description: type('string').describe('Product description'),
          Details: type({
            CCSubType: type("'FutureMultipleTerms' | 'Promotional' | 'Regular'").describe(
              'CCC Subtype Code',
            ),
            CommercialCreditCardItem: type({
              APRRate: type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe('Annual Percentage Rate'),
              'AbilityToSetIndividualLimits?': type('boolean').describe(
                'The ability to set separate limts on different cards in one account',
              ),
              AccessToOnlineDataReportingTool: type('boolean').describe(
                'Describes whether the account have access to an online tool for reprting on expenditure',
              ),
              'AllocationofRepayment?': type('string').describe('Allocation rules for repayment'),
              'AnnualAccountFeeType?': type('string').describe(
                'Details on annual account fee, such as non payable when there is a turnover above a certain sum',
              ),
              AnnualFeeAmount: type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe('Standard fee on the card'),
              'BalanceTransferInterestRatePeriod?': type("'Annual' | 'Monthly'").describe(
                'The period used to define the specific interest rate for balance transfers',
              ),
              'BalanceTransferRate?': type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe('Balance transfer rate'),
              CardScheme: type("'Cashcard' | 'CreditMastercard' | 'CreditVisa'").describe(
                'Card Scheme Code',
              ),
              CashAdvanceRate: type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe('Cash advance rate'),
              CashWithdrawalsAllowed: type('boolean').describe(
                'Describes whether cash withdrawals are allowed',
              ),
              'CashbackPercent?': type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe('Percent of cashback on amount spend'),
              'ChequeFeePercent?': type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe('Percentage fee on convenience cheques'),
              ConvenienceCheque: type('boolean').describe(
                'Describes whether the card account allow convenience cheques',
              ),
              'DateOfChange?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Date of the change if it refers to future terms'),
              DaysInterestFreeCreditIfPaymentFull: type('number.integer').describe(
                'Describes how many interest free days are given if the card is fully paid at each term',
              ),
              ExchangeRateAdjustment: type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe(
                  'The margin added, by certain card issuers, to the scheme rate in order to arrive at the exchange rate qouted as the reference exchange rate to the cardholder',
                ),
              'FeesOnCheque?': type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe('Percentage fee on a convenince cheques'),
              'ForeignCashFee?': type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe('Additional card fee applied to sterling cash withdrawal made abroad'),
              'ForeignCashFeeRate?': type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe(
                  'Additional card fee rate applied to sterling cash withdrawal made abroad',
                ),
              'ForeignPurchaseFee?': type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe(
                  'Additional card fee applied to sterling retail transactions made abroad',
                ),
              'ForeignPurchaseFeeRate?': type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe(
                  'Additional card fee rate applied to sterling retail transactions made abroad',
                ),
              IssuingEmergencyCardsFees: type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe('Amount payable for issuing an emergency card'),
              'LengthPromotionalInDays?': type('number.integer').describe(
                'Describes the length if only a duration is given instead of a date',
              ),
              'MaximumNumberOfCardsPermitted?': type('number.integer').describe(
                'The maximum numbers of cards per account',
              ),
              MinimumCreditLimit: type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe('Minimum £500, maximum subject to status'),
              'MinimumLendingAmount?': type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe('The minimum lending available'),
              'MinimumRepaymentAmount?': type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe('Minimum repayment amount'),
              'MinimumRepaymentPercentage?': type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe('Minimum repayment as percentage'),
              'NonSterlingCashFee?': type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe(
                  'An additional fee applied to certain card cash withdrawals. This fee also applies to cash near fees such as gambling',
                ),
              'NonSterlingCashFeeRate?': type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe(
                  'An additional fee rate applied to certain card cash withdrawals. This fee also applies to cash near fees such as gambling',
                ),
              'NonSterlingPurchaseFee?': type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe('An additional fee applied to certain card retail transactions'),
              'NonSterlingPurchaseFeeRate?': type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe('An additional fee rate applied to certain card retail transactions'),
              'NonSterlingTransactionFee?': type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe('A fee applied to all non-Sterling card transactions'),
              'NonSterlingTransactionFeeRate?': type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe('A fee rate applied to all non-Sterling card transactions'),
              'OverLimitFee?': type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe('Fee applicable if the card was credited over its limit'),
              PaymentDaysAfterStatement: type('number.integer').describe(
                'How many days after statement is the payment expected',
              ),
              'PaymentSchemeExchangeFee?': type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe(
                  'Any payment network fee applied to some or all non-sterling transactions that the card issuer recover directly from the cardholder',
                ),
              'PaymentSchemeExchangeFeeRate?': type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe(
                  'Any payment network fee rate applied to some or all non-sterling transactions that the card issuer recover directly from the cardholder',
                ),
              'PaymentSchemeExchangeRate?': type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe(
                  'The base exchange rate used in settlement of the transaction between issuer and scheme',
                ),
              PurchaseRate: type('string')
                .and(/^-?\d{1,3}\.\d{1,4}$/)
                .describe('Purchase rate'),
              RepaymentFrequency: type(
                "'Daily' | 'Flexible' | 'Fortnightly' | 'HalfYearly' | 'Monthly' | 'Quarterly' | 'Weekly' | 'Yearly'",
              ).describe('Repayment frequency'),
              'RepaymentNotes?': type('string').describe('Additional notes'),
              'StartPromotionOrFutureTerms?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Describes the start date'),
              StatementAtAccountLevel: type('boolean').describe(
                'Describes whether there is a statement at account level',
              ),
              StatementAtPersonalLevel: type('boolean').describe(
                'Describes whether there is a statement at card level',
              ),
              'StopPromotionOrFutureTerms?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Describes the end date'),
              '+': 'reject',
            }).describe('Commercial Credit Card Item '),
            '+': 'reject',
          }).describe('Commercial Credit Card Group '),
          Eligibility: type({
            AgeRestricted: type('boolean').describe(
              "Indicates a customer's age is part of eligibility criteria",
            ),
            'AnnualBusinessTurnover?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Annual Business Turnover'),
            'AnnualBusinessTurnoverCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('Annual Business Turnover Currency'),
            Description: type('string').describe('One paragraph detailing the eligibility'),
            'EligibilityName?': type('string').describe(
              'Free text description, denotes non standard eligibilities not included in the code list',
            ),
            'EligibilityNotes?': type('string').describe(
              'Optional additional notes to supplement the eligibility conditions. Only used for very specific conditions',
            ),
            'EligibilityType?': type
              .enumerated(
                'AnyBusinessCustomer',
                'BusinessOnly',
                'CreditCard',
                'CreditScoring',
                'EmailAddress',
                'ExistingCustomers',
                'IdAndV',
                'Mortgage',
                'NoArrearsOnLoan',
                'NoCustomerInArrears',
                'NoOverOverdraftThirtyDays',
                'NoSoleUkAccountOrBankrupt',
                'NTB',
                'NTBBusiness',
                'SoleStudentAccount',
                'SoleUkAccount',
                'StudentsOnly',
                'TwoMonthsOfCourseStart',
                'UCASFulltimeTwoYears',
              )
              .describe('Eligibility type'),
            'IncomeCondition?': type('string').describe(
              'Stipulates any particular definition of income that applies to the income eligibility and/or method by which income must paid into the account (eg Salary DD)',
            ),
            IncomeTurnoverRelated: type('boolean').describe(
              'Indicates if eligibility linked to income',
            ),
            'MarketingEligibility?': type(
              type(
                "'ExistingCustomers' | 'NewCustomersOnly' | 'SwitchersOnly' | 'StartUp'",
              ).describe('Specific eligibility for marketing'),
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            'MaxNumberOfAccounts?': type('string').describe(
              'Maximum number of the same prodcut the customer may hold',
            ),
            'MaximumAge?': type('number.integer').describe(
              'Maximum age, in years, allowed to hold the account',
            ),
            'MaximumAgeToOpen?': type('number.integer').describe(
              'Maximum age, in years, to open an account',
            ),
            'MaximumOpeningAmount?': type('boolean').describe(
              'A maximum amount to be deposited at opening',
            ),
            'MinIncomeTurnoverPaidIntoAccount?': type('number.integer').describe(
              'Minimum Income Amount required to paid into the account',
            ),
            'MinimumAge?': type('number.integer').describe(
              'Minimum age, in years, required to hold an account',
            ),
            'MinimumDeposit?': type('boolean').describe(
              'A minimum deposit required to hold this account',
            ),
            'MinimumIncomeFrequency?': type(
              "'AcademicTerm' | 'HalfYearly' | 'Monthly' | 'Quarterly' | 'Weekly' | 'Yearly'",
            ).describe(
              'The frequency that the minimum mentioned before is deposited in the account. Yearly is very important for premium accounts',
            ),
            'MinimumIncomeTurnoverAmount?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Minimum income / Turnover required to hold the product'),
            'MinimumIncomeTurnoverCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('Minimum income / Turnover Currency'),
            'MinimumOperatingBalance?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Minimum Operating Balance'),
            'MinimumOperatingBalanceCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('Minimum Operating Balance currency'),
            'MinimumOperatingBalanceExists?': type('boolean').describe(
              'Is there a Minimum Operating Balance?',
            ),
            'OpeningDepositMaximumAmount?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Maximum Amount to be depositing at opening'),
            'OpeningDepositMaximumCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('The currency of the Minimum Amount to be depositing at opening'),
            'OpeningDepositMinimum?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Minimum Amount to be held on account'),
            'OpeningDepositMinimumCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('The currency of the Minimum Amount to be depositing at opening'),
            OtherFinancialHoldingRequired: type('boolean').describe(
              'Indicates that it is necessary to hold another product with the bank in order to be eligible for this product or feature',
            ),
            PreviousBankruptcy: type('boolean').describe(
              'Describes if a previous bankruptcy / insolvency disqualfies for this account Details in ELI-280',
            ),
            ResidencyRestricted: type('boolean').describe(
              "Indicates a customer's residency forms part of the eligibility criteria",
            ),
            'ResidencyRestrictedRegion?': type(
              "'UK' | 'EEA' | 'EU' | 'EFTA' | 'GB - ENG' | 'GB - NIR' | 'GB - SCT' | 'GB - WLS' | 'IRL'",
            ).describe(
              'Indicates a customer must be current resident of a geographic area/country',
            ),
            'SingleJointIncome?': type(
              "'Joint' | 'SoleIncome' | 'SoleOrJoint' | 'Turnover'",
            ).describe(
              'Minimum Income Source. For certain products a minimum income is required. This can be mandated as to the single income or to a joint income. This field describes this',
            ),
            ThirdSectorOrganisations: type('boolean').describe(
              'Is the product available to operate as a Clubs or Societies account?',
            ),
            '+': 'reject',
          }).describe('Eligibility'),
          KeyFeatures: type('string').describe('Product key features'),
          Organisation: type({
            Brand: type({
              TrademarkID: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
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
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                  )
                  .describe('Legal Name of the organisation'),
                '+': 'reject',
              }).describe('Organisation Name'),
              '+': 'reject',
            }).describe('Parent organisation'),
            '+': 'reject',
          }).describe('Organisation'),
          'OtherKeyFeatures?': type('string').describe('Additional Features of the card'),
          PaymentHoliday: type('boolean').describe(
            'Indicates whether a payment holiday is possible',
          ),
          'PaymentHolidayDescription?': type('string').describe(
            'Detailed description on the payment holiday if available',
          ),
          ProductIdentifier: type('string').describe(
            'Identifier within the parent organisation for the product. Must be unique in the organisation',
          ),
          ProductName: type('string').describe('Name of the Commercial Credit Card'),
          'ProductSegment?': type(
            type("'Cashback' | 'Corporate' | 'General' | 'Reward' | 'SME'").describe(
              'Marketing or industry segment that the product is designed for',
            ),
          )
            .array()
            .describe('Marketing or industry segment that the product is designed for'),
          ProductType: type("'CommercialCreditCards'").describe(
            'Descriptive code for the product category',
          ),
          ProductURL: type('string.url[]')
            .and(type('unknown[] >= 1'))
            .describe(
              'URL provided by the organisation which redirects to the product (on live products only). There might be more than one product at a given URL',
            ),
          TsandCs: type('string[]')
            .and(type('unknown[] >= 1'))
            .describe(
              'URL provided by the parent organisation which redirects to the current T&Cs. Only applies on live products',
            ),
          '+': 'reject',
        }).describe('Commercial Credit Card'),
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
    })['~standard'],
  },
})

export const headCommercialCreditCardsHandler = defineHandler({
  header: {
    '~standard': type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })['~standard'],
  },
})

export const getPersonalCurrentAccountsHandler = defineHandler({
  header: {
    '~standard': type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          AccessChannels: type(
            type(
              type(
                "'ATM' | 'Branch' | 'BusinessCommercialCentre' | 'CallCentre' | 'MobileApps' | 'MobileBanking' | 'Online' | 'Phone' | 'Post' | 'PostOffice' | 'RelationshipManager' | 'Text'",
              ).describe('Channel'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Ways to interact with the bank when managing account'),
          Benefits: type({
            Benefit: type('boolean').describe('Describe  one or more benefits if they exist'),
            'BenefitGroup?': type(
              type({
                BenefitItem: type({
                  'BenefitDetail?': type(
                    type({
                      'BenefitDescription?': type('string').describe(
                        'A textual explanation of what the benefit is',
                      ),
                      'BenefitID?': type('string').describe(
                        'Unique benefit identifier per organisation',
                      ),
                      'BenefitName?': type('string').describe('The name of the benefit'),
                      'BenefitType?': type('string').describe(
                        'Type that represents the nature of the benefit',
                      ),
                      'BenefitValue?': type('string').describe(
                        'The value or values permissible for a specific benefit for an individual product representing a product characteristic',
                      ),
                      'Counter?': type('number.integer').describe(
                        'Counter for the criteria (e.g. number of DD)',
                      ),
                      'CriteriaType?': type(
                        type(
                          "'CashDeposit' | 'Deposit' | 'DirectDebit' | 'InitialDeposit' | 'InternetLogon' | 'MobileLogon' | 'RegularDeposit'",
                        ).describe(
                          'Criteria that is required in order to be eligible for the Benefit',
                        ),
                      ).array(),
                      'DefaultToAccounts?': type('boolean').describe(
                        'Is the benefit part of the default account',
                      ),
                      'MaximumCriteria?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Maximum amount for the criteria'),
                      'MinimumCriteria?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Minimum amount for the criteria'),
                      'PromotionEndDate?': type('string')
                        .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .describe(
                          'If the benefit is temporal the end date is when the benefit is no longer applicable',
                        ),
                      'PromotionStartDate?': type('string')
                        .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .describe(
                          'If the benefit is temporal the start date is when the benefit comes into effect',
                        ),
                      '+': 'reject',
                    }).describe('Benefit detail'),
                  ).array(),
                  'DateOfChange?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Date of the change if it refers to future terms'),
                  'LengthPromotionalInDays?': type('number.integer').describe(
                    'Describes the length if only a duration is given instead of a date in days',
                  ),
                  'StartPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the start date'),
                  'StopPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the end date'),
                  '+': 'reject',
                }).describe('Benefit Item'),
                'BenefitSubType?': type(
                  "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                ).describe('Benefit Subtype Code'),
                '+': 'reject',
              }).describe('Benefit Interest Group'),
            ).array(),
            '+': 'reject',
          }).describe('Benefit'),
          CAPricing: type(
            type(
              type({
                CAPricingItem: type({
                  'DateOfChange?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Date of the change if it refers to future terms'),
                  'ExchangeRateAdjustment?': type('string')
                    .and(/^-?\d{1,3}\.\d{1,4}$/)
                    .describe(
                      'The margin added, by certain card issuers, to the scheme rate in order to arrive at the exchange rate qouted as the reference exchange rate to the cardholder',
                    ),
                  'LengthPromotionalInDays?': type('number.integer').describe(
                    'Describes the length if only a duration is given instead of a date',
                  ),
                  'StartPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the start date'),
                  'StopPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the end date'),
                  '+': 'reject',
                }).describe('Card Pricing'),
                ProductState: type("'FutureMultipleTerms' | 'Promotional' | 'Regular'").describe(
                  'Describes if the offering is promotional or a description of a future state.',
                ),
                '+': 'reject',
              }).describe('Card Price'),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'CardNotes?': type('string').describe(
            'Optional additional notes to supplement the card details',
          ),
          CardType: type(
            type(
              type(
                "'BasicCard' | 'BusinessQuickLodgeCard' | 'Cashcard' | 'ContactlessCashcard' | 'ContactlessDebitMastercard' | 'ContactlessDebitVisa' | 'DebitMastercard' | 'VisaDebit' | 'DepositCard' | 'OperatorCard' | 'POCACard'",
              ).describe('Indicates the card scheme'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Card Type available'),
          CardWithdrawalLimit: type('string')
            .and(/^-?\d{1,10}\.\d{1,2}$/)
            .describe(
              'The daily Limit that a customer can get via the ATM. This describes the default limit rather than the maximum',
            ),
          ChequeBookAvailable: type('boolean').describe('Can a chequebook be issued'),
          Contactless: type('boolean').describe('Does the card issued have contactless facility'),
          CreditInterest: type({
            CreditCharged: type('boolean').describe(
              'Is credit paid to the account. The answer will be the condition of all other fields to be filled',
            ),
            'CreditInterestGroup?': type(
              type({
                CreditInterestItem: type({
                  'CalculationFrequency?': type(
                    "'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly' | 'Overnight'",
                  ).describe('How often is interest applied to account'),
                  'CalculationMethod?': type("'Banded' | 'Tiered' | 'Whole'").describe(
                    'Method for interest calculation',
                  ),
                  'DateOfChange?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Date of the change if it refers to future terms'),
                  'EndDate?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe(
                      'If interest is charged on a specific date range as end date (often used for promotion)',
                    ),
                  'FixedInterestLength?': type('number.integer').describe(
                    'Fixed interest length in days',
                  ),
                  'InterestNotes?': type('string').describe(
                    'Additional notes to supplement the interest details',
                  ),
                  'InterestRateType?': type("'Fixed' | 'Variable'").describe(
                    'Credit Interest Payment Rate Type',
                  ),
                  'InterestTiers?': type(
                    type({
                      'APRAERRate?': type('string')
                        .and(/^-?\d{1,3}\.\d{1,4}$/)
                        .describe('AER or APR Rate for comparison'),
                      'DailyChargeForMaximum?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Special charge on tiered overdraft'),
                      'DailyChargeForMinimum?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Special charge on tiered overdraft'),
                      'InterestTier?': type('string').describe('Identifier for the tier'),
                      'Rate?': type('string')
                        .and(/^-?\d{1,3}\.\d{1,4}$/)
                        .describe('Rate being paid by the bank (gross)'),
                      'RateComparisonType?': type(
                        "'APR' | 'AER' | 'Gross' | 'Net' | 'RepApr'",
                      ).describe('Rate Comparison Type'),
                      'TierValueMaximum?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
                        )
                        .describe('Max Value of interst tier'),
                      'TierValueMinimum?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Lower value of interest tier'),
                      '+': 'reject',
                    }).describe('Credit Interest Tiers'),
                  ).array(),
                  'LengthPromotionalInDays?': type('number.integer').describe(
                    'Describes the length if only a duration is given instead of a date',
                  ),
                  'PaymentMethod?': type(
                    "'Compound' | 'PayAway' | 'SelfCredit' | 'SimpleInterest'",
                  ).describe('Credit Interest Payment Method Code'),
                  'StartDate?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe(
                      'If interest is charged on a specific date range as start date (often used for promotion)',
                    ),
                  'StartPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the start date'),
                  'StopPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the end date'),
                  '+': 'reject',
                }).describe('Credit Interest item'),
                'InterestTierSubType?': type(
                  "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                ).describe(
                  'Describes if the offering is promotional, regular or a description of a future state',
                ),
                '+': 'reject',
              }).describe('Credit Interest Group'),
            ).array(),
            '+': 'reject',
          }).describe('Credit Interest'),
          CreditScoringPartOfAccountOpeningForGettingAnAccount: type('boolean').describe(
            'Indicates whether a credit check performed on an inquiry to open an account is submitted',
          ),
          'CreditScoringPartOfAccountOpeningForIDVerification?': type('boolean').describe(
            'Indicates whether a credit check is used to check the address of a potential new account holder',
          ),
          'CreditScoringPartOfAccountOpeningIDVerificationIsAHardOrSoftCreditScore?': type(
            type("'Hard' | 'Soft'").describe('Indicates the type of scoring'),
          ).array(),
          'CreditScoringPartOfAccountOpeningIDVerificationText?': type('string[]').describe(
            'Details on the specific credit scoring',
          ),
          'CreditScoringPartOfAccountOpeningIsAHardOrSoftCreditScore?': type(
            type("'Hard' | 'Soft'").describe('Indicates the type of scoring'),
          )
            .array()
            .describe('Describes the type of credit scoring'),
          'CreditScoringPartOfAccountOpeningText?': type('string').describe(
            'Details on the specific credit scoring',
          ),
          Currency: type(
            type(
              type('string')
                .and(/[A-Z]{3}/)
                .describe('Active or Historic Currency Code'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Currency of the Account. Default to GBP at present'),
          Eligibility: type({
            AgeRestricted: type('boolean').describe(
              "Indicates a customer's age is part of eligibility criteria",
            ),
            'AnnualBusinessTurnover?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Annual Business Turnover'),
            'AnnualBusinessTurnoverCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('Annual Business Turnover Currency'),
            Description: type('string').describe('One paragraph detailing the eligibility'),
            'EligibilityName?': type('string').describe(
              'Free text description, denotes non standard eligibilities not included in the code list',
            ),
            'EligibilityNotes?': type('string').describe(
              'Optional additional notes to supplement the eligibility conditions. Only used for very specific conditions',
            ),
            'EligibilityType?': type
              .enumerated(
                'AnyBusinessCustomer',
                'BusinessOnly',
                'CreditCard',
                'CreditScoring',
                'EmailAddress',
                'ExistingCustomers',
                'IdAndV',
                'Mortgage',
                'NoArrearsOnLoan',
                'NoCustomerInArrears',
                'NoOverOverdraftThirtyDays',
                'NoSoleUkAccountOrBankrupt',
                'NTB',
                'NTBBusiness',
                'SoleStudentAccount',
                'SoleUkAccount',
                'StudentsOnly',
                'TwoMonthsOfCourseStart',
                'UCASFulltimeTwoYears',
              )
              .describe('Eligibility type'),
            'IncomeCondition?': type('string').describe(
              'Stipulates any particular definition of income that applies to the income eligibility and/or method by which income must paid into the account (eg Salary DD)',
            ),
            IncomeTurnoverRelated: type('boolean').describe(
              'Indicates if eligibility linked to income',
            ),
            'MarketingEligibility?': type(
              type(
                "'ExistingCustomers' | 'NewCustomersOnly' | 'SwitchersOnly' | 'StartUp'",
              ).describe('Specific eligibility for marketing'),
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            'MaxNumberOfAccounts?': type('string').describe(
              'Maximum number of the same prodcut the customer may hold',
            ),
            'MaximumAge?': type('number.integer').describe(
              'Maximum age, in years, allowed to hold the account',
            ),
            'MaximumAgeToOpen?': type('number.integer').describe(
              'Maximum age, in years, to open an account',
            ),
            'MaximumOpeningAmount?': type('boolean').describe(
              'A maximum amount to be deposited at opening',
            ),
            'MinIncomeTurnoverPaidIntoAccount?': type('number.integer').describe(
              'Minimum Income Amount required to paid into the account',
            ),
            'MinimumAge?': type('number.integer').describe(
              'Minimum age, in years, required to hold an account',
            ),
            'MinimumDeposit?': type('boolean').describe(
              'A minimum deposit required to hold this account',
            ),
            'MinimumIncomeFrequency?': type(
              "'AcademicTerm' | 'HalfYearly' | 'Monthly' | 'Quarterly' | 'Weekly' | 'Yearly'",
            ).describe(
              'The frequency that the minimum mentioned before is deposited in the account. Yearly is very important for premium accounts',
            ),
            'MinimumIncomeTurnoverAmount?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Minimum income / Turnover required to hold the product'),
            'MinimumIncomeTurnoverCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('Minimum income / Turnover Currency'),
            'MinimumOperatingBalance?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Minimum Operating Balance'),
            'MinimumOperatingBalanceCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('Minimum Operating Balance currency'),
            'MinimumOperatingBalanceExists?': type('boolean').describe(
              'Is there a Minimum Operating Balance?',
            ),
            'OpeningDepositMaximumAmount?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Maximum Amount to be depositing at opening'),
            'OpeningDepositMaximumCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('The currency of the Minimum Amount to be depositing at opening'),
            'OpeningDepositMinimum?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Minimum Amount to be held on account'),
            'OpeningDepositMinimumCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('The currency of the Minimum Amount to be depositing at opening'),
            OtherFinancialHoldingRequired: type('boolean').describe(
              'Indicates that it is necessary to hold another product with the bank in order to be eligible for this product or feature',
            ),
            PreviousBankruptcy: type('boolean').describe(
              'Describes if a previous bankruptcy / insolvency disqualfies for this account Details in ELI-280',
            ),
            ResidencyRestricted: type('boolean').describe(
              "Indicates a customer's residency forms part of the eligibility criteria",
            ),
            'ResidencyRestrictedRegion?': type(
              "'UK' | 'EEA' | 'EU' | 'EFTA' | 'GB - ENG' | 'GB - NIR' | 'GB - SCT' | 'GB - WLS' | 'IRL'",
            ).describe(
              'Indicates a customer must be current resident of a geographic area/country',
            ),
            'SingleJointIncome?': type(
              "'Joint' | 'SoleIncome' | 'SoleOrJoint' | 'Turnover'",
            ).describe(
              'Minimum Income Source. For certain products a minimum income is required. This can be mandated as to the single income or to a joint income. This field describes this',
            ),
            ThirdSectorOrganisations: type('boolean').describe(
              'Is the product available to operate as a Clubs or Societies account?',
            ),
            '+': 'reject',
          }).describe('Eligibility'),
          'Feature?': type(
            type({
              'DateOfChange?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Date of the change if it refers to future terms'),
              ExistingFeature: type('boolean').describe(
                'Indicates whether the account has any feature',
              ),
              'FeatureDetails?': type(
                type({
                  'CriteriaType?': type('string').describe(
                    'Criteria that is required in order to be eligible for the feature',
                  ),
                  'DateOfChange?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Date of the change if it refers to future terms'),
                  'FeatureDescription?': type('string').describe(
                    'A textual explanation of what the feature',
                  ),
                  'FeatureName?': type('string').describe('The name of the feature'),
                  'FeatureSubType?': type(
                    "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                  ).describe(''),
                  'FeatureType?': type('string').describe(
                    'Type that represents the nature of the feature',
                  ),
                  'FeatureValue?': type('string').describe(
                    'The value or values permissible for a specific feature for an individual product representing a product characteristic',
                  ),
                  'LengthPromotionalInDays?': type('number.integer').describe(
                    'Describes the length if only a duration is given instead of a date',
                  ),
                  'StartPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the start date'),
                  'StopPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the end date'),
                }).describe('Feature Details'),
              )
                .array()
                .describe('Feature details'),
              'LengthPromotionalInDays?': type('number.integer').describe(
                'Describes the length if only a duration is given instead of a date',
              ),
              'ProductState?': type("'FutureMultipleTerms' | 'Promotional' | 'Regular'").describe(
                'Describes if the offering is promotional or a description of a future state.',
              ),
              'StartPromotionOrFutureTerms?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Describes the start date'),
              'StopPromotionOrFutureTerms?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Describes the end date'),
            }).describe('Account Features'),
          ).array(),
          FeesAndCharges: type(
            type(
              type({
                Fees: type({
                  'DateOfChange?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Date of the change if it refers to future terms'),
                  FeeDetails: type(
                    type(
                      type({
                        FeeDetail: type({
                          'DateOfChange?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Date of the change if it refers to future terms'),
                          FeeSubDetails: type({
                            'FeeAmount?': type('string')
                              .and(/^-?\d{1,10}\.\d{1,2}$/)
                              .describe('Fee in GBP'),
                            FeeFrequency: type
                              .enumerated(
                                'AcademicTerm',
                                'AccountClosing',
                                'AccountOpening',
                                'AtTimeOfLoanRepayment',
                                'ChargingPeriod',
                                'Daily',
                                'EveryFiveBusinessDays',
                                'Item',
                                'Monthly',
                                'OnAccountAnniversary',
                                'PerHour',
                                'PerOccurrence',
                                'PerSheet',
                                'PerTransactionAmount',
                                'PerTransactionPercentage',
                                'Quarterly',
                                'SixMonthly',
                                'StartOfLoan',
                                'StatementMonthly',
                                'Weekly',
                                'Yearly',
                              )
                              .describe('Triggering frequency of the fee'),
                            'FeeHigherTier?': type('number.integer').describe(
                              'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                            ),
                            'FeeLowerTier?': type('number.integer').describe(
                              'Lower occurrence / range boundary e.g. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                            ),
                            'FeeMax?': type('string')
                              .and(/^-?\d{1,10}\.\d{1,2}$/)
                              .describe('Fee in GBP'),
                            'FeeMin?': type('string')
                              .and(/^-?\d{1,10}\.\d{1,2}$/)
                              .describe('Fee in GBP'),
                            'FeeRate?': type('string')
                              .and(/^-?\d{1,3}\.\d{1,4}$/)
                              .describe('% Rate'),
                            'FeesAndChargesNotes?': type('string').describe(
                              'Supplementary information for fees and charges',
                            ),
                            Negotiable: type('boolean').describe(
                              'Indicates that this Fee Rate or Fee Amount is negotiable based on risk or other factor',
                            ),
                            'RepresentativeRate?': type('string')
                              .and(/^-?\d{1,3}\.\d{1,4}$/)
                              .describe('Representative Rate'),
                            '+': 'reject',
                          }).describe('Fee Sub Details'),
                          FeeType: type
                            .enumerated(
                              'Other',
                              'ATMDonation',
                              'ATMDeposATMPaidIn',
                              'ReportCertBalance',
                              'ATMAbroadConVisaCredit',
                              'ATMAbroadConVisaDebit',
                              'ATMCardnetEnvIn',
                              'ATMCashGroupATMCreditCard',
                              'ATMCashNonGroupATMCredittcard',
                              'ATMCashGroupATMDebitCard',
                              'ATMCashNonGroupATMDebitcard',
                              'ATMConGroupATM',
                              'ATMAbroad',
                              'ATMForeignCashDebCard',
                              'ATMAbroadGoldVisaDebit',
                              'ATMSpainCashCard',
                              'ATMSpainDebitCard',
                              'ATMSpainConversionDebitCard',
                              'ATMSpainConversionCashCard',
                              'ATMNonSterlingWithdrawal',
                              'ATMAbroadVisaCredit',
                              'ATMAbroadVisaDebit',
                              'ATMAbroadConVisaGoldDebit',
                              'ATMWidthdrawCash',
                              'BACSOnLineAncilliary',
                              'BACSBatch',
                              'BACSOnLineFile',
                              'BACSFileItem',
                              'BACSOnLineSetup ',
                              'BACSItem',
                              'BACSItemInterbranch',
                              'BACSBulkBatch',
                              'BACSOnLineOverlimit',
                              'BACSOnLinePayment',
                              'BACSRecallItem',
                              'BACSOnLineService',
                              'BACSBulkInternet',
                              'BACSTELDirDebSmartCard',
                              'BACSTELDirDebWebInit',
                              'BACSTELirDebWebInit',
                              'BACSTELDirDebOverlimit',
                              'BACSTELDirDebPayment',
                              'BACSTELDirDebService',
                              'BACSTELDirDebAncilliary',
                              'BACSDirectItemProfile',
                              'BACSTELAncilliary',
                              'BACSTELSmartCard',
                              'BACSTELFile',
                              'BACSTELSetup ',
                              'BACSTELOverlimit',
                              'BACSTELPayment',
                              'BACSTELService',
                              'CHAPSOutBranch',
                              'CHAPSCancellation',
                              'CHAPSOutOnlineDepositAcc',
                              'CHAPSIn',
                              'CHAPSOutInterBank',
                              'CHAPSInterBank',
                              'CHAPSOutPost',
                              'CHAPSOutInterBranch',
                              'CHAPSOut',
                              'CHAPSOutOnline',
                              'CHAPSandForeignPay',
                              'CHAPSOutManual',
                              'CardCardReplacement',
                              'DraftsCounter',
                              'DraftsBankers',
                              'DraftsIntlPayableAbroad',
                              'DraftsLostStolen',
                              'CardPersonalisedCard',
                              'DraftsIntlStoppedCancelled',
                              'EuroChqXLess',
                              'EuroChqXPlus',
                              'FPSOutFutureDated',
                              'FPSOutImmediate',
                              'FPSOut',
                              'FPSOutOwn',
                              'FPSInBranch',
                              'FPSUKPayUrgent',
                              'LegalArticlesReport',
                              'LegalSealing',
                              'LegalBondAndGuarantee',
                              'LegalCourtOrder',
                              'LegalCoSearch',
                              'LegalDepositAssignment',
                              'LegalGuaranteePrep',
                              'LegalLifePolicyPrepCo',
                              'LegalLifePolicyPrepPersonal',
                              'LegalPriorityPariPassu',
                              'LegalSubordinationAgreement',
                              'DirDebDirectDebitAdmin',
                              'DirDebDirectDebitCancel',
                              'IntlPayBIBForeignLimit',
                              'IntlPayCreditTransCust',
                              'IntlPayCreditTransNonCust',
                              'IntlPayUrgentPaymentForeign',
                              'IntlPayExpressMoneyMover',
                              'IntlPayEEAPayUrgent',
                              'IntlPayIrishPayUrgent',
                              'IntlPayEEAPay',
                              'IntlPayForeignIn1CPlus',
                              'IntlPayForeignPaymentInUKAcc',
                              'IntlPayForeignCharge',
                              'IntlPayForeignCancellation',
                              'IntlPayForeignStandardEUEuroBIC',
                              'IntlPayFXFeeRate',
                              'IntlPayForeignInternet',
                              'IntlPayForeign',
                              'IntlPayForeignInbound',
                              'IntlPayFXPaymentOut',
                              'IntlPayForeignInSub1C',
                              'IntlPayFXRate',
                              'IntlPayForeignStandardEUEuroNoBIC',
                              'IntlPayFXPaymentOutIR',
                              'IntlPayFXFee',
                              'IntlPayPurchaseNonSterling',
                              'IntlPayPostPaymentForeign',
                              'IntlPayPurchaseRateNonSterling',
                              'IntlPayPaymentTracing',
                              'IntlPayStandardMoneyMover',
                              'IntlPayMT101Transaction',
                              'IntlPayTransNonSterling',
                              'IntlPayTransRateNonSterling',
                              'IntlPayForeignUrgentEUEuroBIC',
                              'IntlPayForeignUrgentEUEuroNoBIC',
                              'IntlPayUrgentPaymentGroup',
                              'IntlPayUrgentPaymentUK',
                              'IntlPayUSAPayUrgent',
                              'IntlPayCurrencyPurchase',
                              'IntlPayWorldpayPayment',
                              'IntlPayCurrencyWithdraw',
                              'InvPayBankDetailsWrong',
                              'InvPayForeignBCNR',
                              'InvPayForeignRecall',
                              'InvGeneralInq',
                              'InvOldInstruction',
                              'InvPayPaymentRecall',
                              'InvPayReturnDebitXVLess',
                              'InvPayReturnDebitXVPlus',
                              'InvPayStopPayment',
                              'InvPayStandingOrdUnpaid',
                              'SafeKeepAccess',
                              'SafeKeepDeedMedium',
                              'SafeKeepingEnvelope',
                              'SafeKeepingInspection',
                              'SafeKeepingLargeItem',
                              'SafeKeepMultipleItems',
                              'SafeKeepingParcel',
                              'SafeKeepDeedSmall',
                              'SafeKeepOneItem',
                              'SafeKeepSafeCustody',
                              'LoanArrangementFeePC',
                              'LoanArrangement',
                              'LoanEarlyRepayment',
                              'LoanLatePayment',
                              'LoanSMEUnsecuredLoan',
                              'LoanTieredArrangement',
                              'NightSafeNightSafeBankOpen',
                              'NightSafeCreditSub5K',
                              'NightSafeNightSafe',
                              'NightSafeNightSafePaidIn',
                              'OverdraftAnnualReview',
                              'OverdraftTempOverdraft',
                              'OverdraftUnauthorisedBorrowing',
                              'POPostOfficeCounterCredit',
                              'POPostOfficeCashCredit',
                              'POPostOfficeCashOut',
                              'POPostOfficeWithdrawal',
                              'ChqBookTheftLossAllStopped',
                              'ChqIssuedCurrencyAcc',
                              'ChqCopy',
                              'ChqDraft',
                              'ChqIn',
                              'ChqDraftSterling',
                              'ChqOutIssued',
                              'ChqSpecialChqPresentation',
                              'ChqCounterCheque',
                              'ChqChequeswithStatement',
                              'ChqStopped',
                              'ChqTrans',
                              'ChqDraftFX',
                              'ChqForeignCourier',
                              'ChqForeignNegTenThou',
                              'ChqForeignNegHundred',
                              'ChequeForeignBankDivi',
                              'ChqForeignNegFiftyThou',
                              'ChqPensionCheque',
                              'ChequeForeignOtherDivi',
                              'ChqForeignNegFiveThou',
                              'ChqForeignNegMax',
                              'ChqForeignGBPMMDPlus',
                              'ChqGiftCheque',
                              'ChqCounterLodgement',
                              'ChqCashDropLodgement',
                              'ChqChequePhotocopy',
                              'ChqPostOfficeCredit',
                              'ChqPostOfficeChequeCollected',
                              'ChqChequeRetrieval',
                              'ChqReconcilliationPerTrans',
                              'ChqSpecialPresentationCount',
                              'ChqSpecialPresentationPTT',
                              'ChqUnpaidCharge',
                              'ChqUnpaidTransIn',
                              'ChqUnpaidTransOut',
                              'ChqUnpaidCheque',
                              'ReportAuditLetter',
                              'ReportFAXAdviceAdditional',
                              'ReportTelAdviceAdditional',
                              'ReportCreditHistory',
                              'ReportCertInterestDuplicate',
                              'ReportCertInterest',
                              'ReportCreditHistoryAdditionalInYear',
                              'ReportForeignStatusEnqElec',
                              'ReportForeignStatusEnq',
                              'ReportCashBackorInterestAnal',
                              'ReportStatementChqDaily',
                              'ReportStatementChqFortnightly',
                              'ReportStatementChqMonthly',
                              'ReportStatementChqWeekly',
                              'ReportStatementAndDiviChq',
                              'ReportReference',
                              'ReportReferralItem',
                              'ReportStatementByATM',
                              'ReportStatementByBranch',
                              'ReportStatementCopyRegular',
                              'ReportStatusEnquiry',
                              'ReportStatementFrequent',
                              'ReportStatementMonthly',
                              'ReportStatementCopy1',
                              'ReportStatementToBranch',
                              'ReportSMSTextMiniStatementorAlert',
                              'ReportStatementFortnightly',
                              'ReportSMSTextMiniStatementWoM',
                              'ReportSMSTextAlertBalance',
                              'ReportSMSTextAlert',
                              'ReportTaxCert',
                              'ReportWeeklyStatement',
                              'ReportTextMessageBanking',
                              'SEPACancellation',
                              'SEPABranch',
                              'SEPACredit',
                              'SEPADirectDebit',
                              'SEPAIn',
                              'SEPAEuro',
                              'SEPAOut',
                              'SEPAUnpaid',
                              'SEPAWinbitsAnnual Service',
                              'SEPAWinbitsTransaction',
                              'TransBillPaymentBranch',
                              'TransBillCollect',
                              'TransTelephoneBillPayment',
                              'TransBankPayment',
                              'TransBillPaymentTelephone',
                              'TransCorrespondentBankFee',
                              'TransCreditTransferUKDifferent',
                              'TransCreditTransferUKSame',
                              'TransCredit',
                              'TransCreditTransfer',
                              'TransBranchCredit',
                              'TransDebit',
                              'TransDebCardDeb',
                              'TransUKDirDeb',
                              'TransManualDeb',
                              'TransBuyForeignWithGBP',
                              'TransGoodValueReq',
                              'TransSWIFTOutUKForeign',
                              'TransInconpleteInstruction',
                              'TransManualEntries',
                              'TransManualTrans',
                              'TransNonSterling',
                              'TransPOSSaleForeign',
                              'TransPriPaymentPost',
                              'TransPOSSaleUK',
                              'TransReturnPayment',
                              'TransReconciliationPerTrans',
                              'TransStandingOrdAdmin',
                              'TransStandingOrd',
                              'TransStandingOrdManPay',
                              'TransTravellersChqOtherBank',
                              'TransTelBusiPriPaymentForeignToUKAcc',
                              'TransTeleItem',
                              'TransTelBusiPriPaymentToGrpAcc',
                              'TransTravellersChqRate',
                              'TransTransferExGroup',
                              'TransUnauthorisedPaidTrans',
                              'TransUrgentPaymentPostal',
                              'TransUnpaidTrans',
                              'TransTelBusiPriPaymentToNonGrpAcc',
                              'TransSWIFTOutNonEEASterling',
                              'AutoAutoCredit',
                              'AutoAutomatedEntries',
                              'AutoAutoCreditPhoneInet',
                              'AutoAutomatedTrans',
                              'AutoDebitCardCommercial',
                              'AutoFPSAutoCredit',
                              'VisaConvertAbroadForeign',
                              'VisaBureauDeChange',
                              'VisaTravellersChqorCurrency',
                              'OnlineInternetBillPayment',
                              'OnlineBusinessOnlineEuroPayment',
                              'OnlineBusinessOnlineUrgentEuroPayment',
                              'OnlineBusinessOnlineForeignPayment',
                              'OnlineInterbankTransfer',
                              'OnlineInterbankPerTransfer',
                              'OnlineInterbranchTransfer',
                              'OnlineInterbranchPerTransfer',
                              'OnlineSubscriptionMonthly',
                              'OnlineBankingPayment',
                              'OnlineBankingSubscription',
                              'OnlinePOSSale',
                              'OnlinePersonalCustAncillarys',
                              'OnlinePersonalCustService',
                              'OnlinePersonalCustOverlimits',
                              'OnlineReplacementCardReader',
                              'OnlinePersonalCustSetUp',
                              'OnlinePersonalCustTransaction',
                              'OnlinePaymentinGBPtoUK',
                              'OnlineUrgentPayment',
                              'OnlinePaymentinUSDtoUS',
                              'OnlineBulkDirectDebSterling',
                              'ForeignChqSent',
                              'ForeignChqSelf',
                              'ForeignChqEncashment',
                              'ForeignFXInwardsCust',
                              'ForeignFXTransfersROI',
                              'ForeignFXForwardTrans',
                              'ForeignFXTransfersBOI',
                              'ForeignExMaintenance',
                              'ForeignFXInwardsNonCust',
                              'ForeignFXOutwards',
                              'ForeignPurchase',
                              'ForeignStatusRep',
                              'ForeignChqDraft',
                              'ForeignChqCLess',
                              'ForeignChqMLess',
                              'ForeignChqOther',
                              'ForeignChqMPlus',
                              'ForeignChqCCC',
                              'ServiceCAccountFee',
                              'ServiceCAccountFeeMonthly',
                              'ServiceCAccountFeeQuarterly',
                              'ServiceCBalanceHandling',
                              'ServiceCFixedTariff',
                              'ServiceCBusiDepAccBreakage',
                              'ServiceCMonitorDaily',
                              'ServiceCManagementFee',
                              'ServiceCMinimumMonthlyFee',
                              'ServiceCMonitorMonthly',
                              'ServiceCMonitorWeekly',
                              'ServiceCSecurityFee',
                              'ServiceCMT940AccountFirst',
                              'ServiceCMT940AccountSubsequent',
                              'ServiceCOther',
                              'CounterCoinHandling',
                              'CounterCashIn',
                              'CounterCashInNotUs',
                              'CounterCashOut',
                              'CounterCashX',
                              'CounterForeignCashMax',
                              'CounterForeignNoteHandling',
                              'CounterForeignCashOut',
                              'CounterCashFeeRate',
                              'CounterForeignCashOutTx',
                              'CounterCounterLodgement',
                              'CounterCashDropLodgement',
                              'CounterNotesLodged',
                              'CounterNotesOut',
                              'CounterCashInOwn',
                              'CounterPaidTrans',
                              'CounterCashFeePercent',
                            )
                            .describe('A description of the Fee type'),
                          'LengthPromotionalInDays?': type('number.integer').describe(
                            'Describes the length if only a duration is given instead of a date',
                          ),
                          'Other?': type('string').describe('Describe other fee type'),
                          'StartPromotionOrFutureTerms?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Describes the start date'),
                          'StopPromotionOrFutureTerms?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Describes the end date'),
                          '+': 'reject',
                        }).describe('Fee Detail'),
                        FeeSubType: type(
                          "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                        ).describe('Fee Sub Type code'),
                        '+': 'reject',
                      }).describe('Fee Details'),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                  'FeeHigherTier?': type('number.integer').describe(
                    'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                  ),
                  'FeeLowerTier?': type('number.integer').describe(
                    'Lower occurrence / range boundary e.g.. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                  ),
                  'LengthPromotionalInDays?': type('number.integer').describe(
                    'Describes the length if only a duration is given instead of a date',
                  ),
                  'StartPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the start date'),
                  'StopPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the end date'),
                  '+': 'reject',
                }).describe('Fees'),
                ProductState: type("'FutureMultipleTerms' | 'Promotional' | 'Regular'").describe(
                  'Describes if the offering is promotional or a description of a future state.',
                ),
                '+': 'reject',
              }).describe('Fees And Charges'),
            ).array(),
          ).and(type('unknown[] >= 1')),
          InternationalPaymentsSupported: type('boolean').describe(
            'Indicates that the account supports international payments',
          ),
          'MaximumMonthlyCharge?': type('string')
            .and(/^-?\d{1,10}\.\d{1,2}$/)
            .describe('The maximum Relevant Charges that could accrue'),
          'MobileWallet?': type(
            type(
              "'AndroidPay' | 'ApplePay' | 'IssuerMobileApp' | 'MobileBankingApp' | 'Other' | 'PayM' | 'SamsungPay' | 'VodafoneWallet'",
            ).describe(
              'Mobile wallet supported by this product. A mobile wallet being any electronic device that allows an individual to make electronic commerce transactions',
            ),
          )
            .array()
            .describe(
              'Mobile wallet supported by this product. A mobile wallet being any electronic device that allows an individual to make electronic commerce transactions',
            ),
          Organisation: type({
            Brand: type({
              TrademarkID: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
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
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                  )
                  .describe('Legal Name of the organisation'),
                '+': 'reject',
              }).describe('Organisation Name'),
              '+': 'reject',
            }).describe('Parent organisation'),
            '+': 'reject',
          }).describe('Organisation'),
          'Overdraft?': type(
            type({
              'DateOfChange?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Date of the change if it refers to future terms'),
              'FeeChargeNegotiableIndicator?': type("'No' | 'Yes'").describe(
                'Fee Charge negotiable Indicator',
              ),
              'FeesAndCharges?': type(
                type({
                  'FeeChargeAmount?': type('string')
                    .and(/^-?\d{1,10}\.\d{1,2}$/)
                    .describe('Charge applied to tier'),
                  'FeeChargeApplicationFrequency?': type(
                    "'AcademicTerm' | 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly' | 'Overnight' | 'Other'",
                  ).describe('Frequency with which the rate, or amount is charged'),
                  'FeeChargeCalculationFrequency?': type(
                    "'AcademicTerm' | 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly' | 'Overnight' | 'Other'",
                  ).describe('Frequency with which the rate, or amount is calculated'),
                  'FeeChargeOtherApplicationFrequency?': type({
                    'Code?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                      )
                      .describe(
                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                      ),
                    'Description?': type('string').describe(
                      "Description for 'Other' code set value applicable to specified attribute",
                    ),
                    'Name?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe("Name of 'Other' code set value applicable to specified attribute"),
                    '+': 'reject',
                  }).describe('Other Code Type'),
                  'FeeChargeOtherCalculationFrequency?': type({
                    'Code?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                      )
                      .describe(
                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                      ),
                    'Description?': type('string').describe(
                      "Description for 'Other' code set value applicable to specified attribute",
                    ),
                    'Name?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe("Name of 'Other' code set value applicable to specified attribute"),
                    '+': 'reject',
                  }).describe('Other Code Type'),
                  'FeeChargeOtherType?': type({
                    'Code?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                      )
                      .describe(
                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                      ),
                    'Description?': type('string').describe(
                      "Description for 'Other' code set value applicable to specified attribute",
                    ),
                    'Name?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe("Name of 'Other' code set value applicable to specified attribute"),
                    '+': 'reject',
                  }).describe('Other Code Type'),
                  'FeeChargeRate?': type('string')
                    .and(/^-?\d{1,3}\.\d{1,4}$/)
                    .describe('Fee charge rate applied to tier'),
                  'FeeChargeRateOtherType?': type({
                    'Code?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                      )
                      .describe(
                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                      ),
                    'Description?': type('string').describe(
                      "Description for 'Other' code set value applicable to specified attribute",
                    ),
                    'Name?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe("Name of 'Other' code set value applicable to specified attribute"),
                    '+': 'reject',
                  }).describe('Other Code Type'),
                  'FeeChargeRateType?': type("'Gross' | 'Net' | 'Other'").describe(
                    'Rate type other than EAR',
                  ),
                  FeeChargeType: type(
                    "'Periodic' | 'Minimum' | 'Maximum' | 'Setup' | 'Review' | 'Renewal' | 'MinimumSetup' | 'MaximumSetup' | 'Total' | 'Item' | 'EmergencyLending' | 'Other'",
                  ).describe('Type of fee or charge'),
                  '+': 'reject',
                }).describe('Overdraft Fees Charges'),
              ).array(),
              'LengthPromotionalInDays?': type('number.integer').describe(
                'Describes the length if only a duration is given instead of a date',
              ),
              'MaximumMonthlyOverdraftCharge?': type('string')
                .and(/^-?\d{1,10}\.\d{1,2}$/)
                .describe('Maximum Monthly Charge (MMC) for Overdraft fee and charges.'),
              'Notes?': type('string').describe('Notes on the overdraft'),
              'OverdraftProductState?': type(
                "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
              ).describe(
                'Describes if the offering is promotional or a description of a future state.',
              ),
              'OverdraftTierBandSet?': type(
                type({
                  'ArrangementOtherType?': type({
                    'Code?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                      )
                      .describe(
                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                      ),
                    'Description?': type('string').describe(
                      "Description for 'Other' code set value applicable to specified attribute",
                    ),
                    'Name?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe("Name of 'Other' code set value applicable to specified attribute"),
                    '+': 'reject',
                  }).describe('Other Code Type'),
                  ArrangementType: type("'Unarranged' | 'Arranged' | 'Other'").describe(
                    'Defines the arrangement of the overdraft',
                  ),
                  'BufferAmount?': type('string')
                    .and(/^-?\d{1,10}\.\d{1,2}$/)
                    .describe('Amount on overdraft that is prearranged'),
                  CMADefinedIndicator: type('boolean').describe(
                    'describes that the tiers and bands are set by the CMA order, as opposed to be set by the banks',
                  ),
                  'EAR?': type('string')
                    .and(/^-?\d{1,3}\.\d{1,4}$/)
                    .describe('EAR of the Overdraft Set'),
                  'FeesAndCharges?': type(
                    type({
                      'FeeChargeAmount?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Charge applied to tier'),
                      'FeeChargeApplicationFrequency?': type(
                        "'AcademicTerm' | 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly' | 'Overnight' | 'Other'",
                      ).describe('Frequency with which the rate, or amount is charged'),
                      'FeeChargeCalculationFrequency?': type(
                        "'AcademicTerm' | 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly' | 'Overnight' | 'Other'",
                      ).describe('Frequency with which the rate, or amount is calculated'),
                      'FeeChargeOtherApplicationFrequency?': type({
                        'Code?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                          )
                          .describe(
                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                          ),
                        'Description?': type('string').describe(
                          "Description for 'Other' code set value applicable to specified attribute",
                        ),
                        'Name?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                          )
                          .describe(
                            "Name of 'Other' code set value applicable to specified attribute",
                          ),
                        '+': 'reject',
                      }).describe('Other Code Type'),
                      'FeeChargeOtherCalculationFrequency?': type({
                        'Code?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                          )
                          .describe(
                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                          ),
                        'Description?': type('string').describe(
                          "Description for 'Other' code set value applicable to specified attribute",
                        ),
                        'Name?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                          )
                          .describe(
                            "Name of 'Other' code set value applicable to specified attribute",
                          ),
                        '+': 'reject',
                      }).describe('Other Code Type'),
                      'FeeChargeOtherType?': type({
                        'Code?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                          )
                          .describe(
                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                          ),
                        'Description?': type('string').describe(
                          "Description for 'Other' code set value applicable to specified attribute",
                        ),
                        'Name?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                          )
                          .describe(
                            "Name of 'Other' code set value applicable to specified attribute",
                          ),
                        '+': 'reject',
                      }).describe('Other Code Type'),
                      'FeeChargeRate?': type('string')
                        .and(/^-?\d{1,3}\.\d{1,4}$/)
                        .describe('Fee charge rate applied to tier'),
                      'FeeChargeRateOtherType?': type({
                        'Code?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                          )
                          .describe(
                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                          ),
                        'Description?': type('string').describe(
                          "Description for 'Other' code set value applicable to specified attribute",
                        ),
                        'Name?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                          )
                          .describe(
                            "Name of 'Other' code set value applicable to specified attribute",
                          ),
                        '+': 'reject',
                      }).describe('Other Code Type'),
                      'FeeChargeRateType?': type("'Gross' | 'Net' | 'Other'").describe(
                        'Rate type other than EAR',
                      ),
                      FeeChargeType: type(
                        "'Periodic' | 'Minimum' | 'Maximum' | 'Setup' | 'Review' | 'Renewal' | 'MinimumSetup' | 'MaximumSetup' | 'Total' | 'Item' | 'EmergencyLending' | 'Other'",
                      ).describe('Type of fee or charge'),
                      '+': 'reject',
                    }).describe('Overdraft Fees Charges'),
                  )
                    .array()
                    .describe('Type of fee or charge'),
                  'Notes?': type('string').describe('Notes on the Overdraft'),
                  'OverdraftTierBand?': type(
                    type({
                      'EAR?': type('string')
                        .and(/^-?\d{1,3}\.\d{1,4}$/)
                        .describe('EAR of the Tier'),
                      'FeesAndCharges?': type(
                        type({
                          'FeeChargeAmount?': type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe('Charge applied to tier'),
                          'FeeChargeApplicationFrequency?': type(
                            "'AcademicTerm' | 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly' | 'Overnight' | 'Other'",
                          ).describe('Frequency with which the rate, or amount is charged'),
                          'FeeChargeCalculationFrequency?': type(
                            "'AcademicTerm' | 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly' | 'Overnight' | 'Other'",
                          ).describe('Frequency with which the rate, or amount is calculated'),
                          'FeeChargeOtherApplicationFrequency?': type({
                            'Code?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                              )
                              .describe(
                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                              ),
                            'Description?': type('string').describe(
                              "Description for 'Other' code set value applicable to specified attribute",
                            ),
                            'Name?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                              )
                              .describe(
                                "Name of 'Other' code set value applicable to specified attribute",
                              ),
                            '+': 'reject',
                          }).describe('Other Code Type'),
                          'FeeChargeOtherCalculationFrequency?': type({
                            'Code?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                              )
                              .describe(
                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                              ),
                            'Description?': type('string').describe(
                              "Description for 'Other' code set value applicable to specified attribute",
                            ),
                            'Name?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                              )
                              .describe(
                                "Name of 'Other' code set value applicable to specified attribute",
                              ),
                            '+': 'reject',
                          }).describe('Other Code Type'),
                          'FeeChargeOtherType?': type({
                            'Code?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                              )
                              .describe(
                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                              ),
                            'Description?': type('string').describe(
                              "Description for 'Other' code set value applicable to specified attribute",
                            ),
                            'Name?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                              )
                              .describe(
                                "Name of 'Other' code set value applicable to specified attribute",
                              ),
                            '+': 'reject',
                          }).describe('Other Code Type'),
                          'FeeChargeRate?': type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe('Fee charge rate applied to tier'),
                          'FeeChargeRateOtherType?': type({
                            'Code?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
                              )
                              .describe(
                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                              ),
                            'Description?': type('string').describe(
                              "Description for 'Other' code set value applicable to specified attribute",
                            ),
                            'Name?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                              )
                              .describe(
                                "Name of 'Other' code set value applicable to specified attribute",
                              ),
                            '+': 'reject',
                          }).describe('Other Code Type'),
                          'FeeChargeRateType?': type("'Gross' | 'Net' | 'Other'").describe(
                            'Rate type other than EAR',
                          ),
                          FeeChargeType: type(
                            "'Periodic' | 'Minimum' | 'Maximum' | 'Setup' | 'Review' | 'Renewal' | 'MinimumSetup' | 'MaximumSetup' | 'Total' | 'Item' | 'EmergencyLending' | 'Other'",
                          ).describe('Type of fee or charge'),
                          '+': 'reject',
                        }).describe('Overdraft Fees Charges'),
                      )
                        .array()
                        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                      'Notes?': type('string').describe('Notes on the Overdraft'),
                      'TierBandIdentification?': type('string').describe(
                        'Identification of the tier or band',
                      ),
                      TierValueMaximum: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
                        )
                        .describe('Maximum value of the tier'),
                      TierValueMinimum: type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Minimum value of the tier'),
                      '+': 'reject',
                    }).describe('Tiers'),
                  ).array(),
                  'TierBandSetIdentification?': type('string').describe(
                    'Identification of the set of tiers or bands',
                  ),
                  '+': 'reject',
                }).describe('Tier Bandset'),
              )
                .array()
                .describe('Overdraft Tier Band Set'),
              'OverdraftType?': type("'Committed' | 'OnDemand'").describe(
                'Defines if the overdraft facility is committed ',
              ),
              'StartPromotionOrFutureTerms?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Describes the start date'),
              'StopPromotionOrFutureTerms?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Describes the end date'),
              'Term?': type('string').describe(
                'The duration of the overdraft, if it is non permanent',
              ),
              '+': 'reject',
            }).describe('Overdraft'),
          ).array(),
          OverdraftOffered: type('boolean').describe(
            'Indicates whether an overdraft offered for this account',
          ),
          ProductDescription: type('string').describe(
            'Description of the product provided by the parent organisation',
          ),
          ProductIdentifier: type('string').describe(
            'Identifier within the parent organisation for the product. Must be unique in the organisation',
          ),
          'ProductName?': type('string').describe(
            'The name of the product used for marketing purposes from a customer perspective. i.e. what the customer would recognise',
          ),
          ProductSegment: type(
            type(
              type(
                "'Basic' | 'Business' | 'General' | 'Graduate' | 'International' | 'Packaged' | 'Personal' | 'Premium' | 'Reward' | 'SME' | 'Student' | 'YoungAdult' | 'Youth'",
              ).describe('Marketing or industry segment that the product is designed for'),
            ).array(),
          ).and(type('unknown[] >= 1')),
          ProductType: type("'PCA'").describe('Descriptive code for the product category'),
          ProductURL: type('string.url[]')
            .and(type('unknown[] >= 1'))
            .describe(
              'URL provided by the organisation which redirects to the product (on live products only). There might be more than one product at a given URL',
            ),
          TsandCs: type('string[]')
            .and(type('unknown[] >= 1'))
            .describe(
              'URL provided by the parent organisation which redirects to the current T&Cs',
            ),
        }).describe('Personal Current Account'),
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
    })['~standard'],
  },
})

export const headPersonalCurrentAccountsHandler = defineHandler({
  header: {
    '~standard': type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })['~standard'],
  },
})

export const getUnsecuredSmeLoansHandler = defineHandler({
  header: {
    '~standard': type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          'ArrearsTreatment?': type('string').describe('Arrears treatment'),
          Benefits: type({
            Benefit: type('boolean').describe('Describe  one or more benefits if they exist'),
            'BenefitGroup?': type(
              type({
                BenefitItem: type({
                  'BenefitDetail?': type(
                    type({
                      'BenefitDescription?': type('string').describe(
                        'A textual explanation of what the benefit is',
                      ),
                      'BenefitID?': type('string').describe(
                        'Unique benefit identifier per organisation',
                      ),
                      'BenefitName?': type('string').describe('The name of the benefit'),
                      'BenefitType?': type('string').describe(
                        'Type that represents the nature of the benefit',
                      ),
                      'BenefitValue?': type('string').describe(
                        'The value or values permissible for a specific benefit for an individual product representing a product characteristic',
                      ),
                      'Counter?': type('number.integer').describe(
                        'Counter for the criteria (e.g. number of DD)',
                      ),
                      'CriteriaType?': type(
                        type(
                          "'CashDeposit' | 'Deposit' | 'DirectDebit' | 'InitialDeposit' | 'InternetLogon' | 'MobileLogon' | 'RegularDeposit'",
                        ).describe(
                          'Criteria that is required in order to be eligible for the Benefit',
                        ),
                      ).array(),
                      'DefaultToAccounts?': type('boolean').describe(
                        'Is the benefit part of the default account',
                      ),
                      'MaximumCriteria?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Maximum amount for the criteria'),
                      'MinimumCriteria?': type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Minimum amount for the criteria'),
                      'PromotionEndDate?': type('string')
                        .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .describe(
                          'If the benefit is temporal the end date is when the benefit is no longer applicable',
                        ),
                      'PromotionStartDate?': type('string')
                        .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .describe(
                          'If the benefit is temporal the start date is when the benefit comes into effect',
                        ),
                      '+': 'reject',
                    }).describe('Benefit detail'),
                  ).array(),
                  'DateOfChange?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Date of the change if it refers to future terms'),
                  'LengthPromotionalInDays?': type('number.integer').describe(
                    'Describes the length if only a duration is given instead of a date in days',
                  ),
                  'StartPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the start date'),
                  'StopPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the end date'),
                  '+': 'reject',
                }).describe('Benefit Item'),
                'BenefitSubType?': type(
                  "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                ).describe('Benefit Subtype Code'),
                '+': 'reject',
              }).describe('Benefit Interest Group'),
            ).array(),
            '+': 'reject',
          }).describe('Benefit'),
          Currency: type(
            type(
              type('string')
                .and(/[A-Z]{3}/)
                .describe('Active or Historic Currency Code'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Currency of the Account. Default to GBP at present'),
          CustomerAccessChannels: type(
            type(
              type(
                "'Branch' | 'MobileBankingApp' | 'Online' | 'Phone' | 'Post' | 'PostOffice' | 'Text'",
              ).describe(''),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Ways to interact with the bank'),
          Eligibility: type({
            AgeRestricted: type('boolean').describe(
              "Indicates a customer's age is part of eligibility criteria",
            ),
            'AnnualBusinessTurnover?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Annual Business Turnover'),
            'AnnualBusinessTurnoverCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('Annual Business Turnover Currency'),
            Description: type('string').describe('One paragraph detailing the eligibility'),
            'EligibilityName?': type('string').describe(
              'Free text description, denotes non standard eligibilities not included in the code list',
            ),
            'EligibilityNotes?': type('string').describe(
              'Optional additional notes to supplement the eligibility conditions. Only used for very specific conditions',
            ),
            'EligibilityType?': type
              .enumerated(
                'AnyBusinessCustomer',
                'BusinessOnly',
                'CreditCard',
                'CreditScoring',
                'EmailAddress',
                'ExistingCustomers',
                'IdAndV',
                'Mortgage',
                'NoArrearsOnLoan',
                'NoCustomerInArrears',
                'NoOverOverdraftThirtyDays',
                'NoSoleUkAccountOrBankrupt',
                'NTB',
                'NTBBusiness',
                'SoleStudentAccount',
                'SoleUkAccount',
                'StudentsOnly',
                'TwoMonthsOfCourseStart',
                'UCASFulltimeTwoYears',
              )
              .describe('Eligibility type'),
            'IncomeCondition?': type('string').describe(
              'Stipulates any particular definition of income that applies to the income eligibility and/or method by which income must paid into the account (eg Salary DD)',
            ),
            IncomeTurnoverRelated: type('boolean').describe(
              'Indicates if eligibility linked to income',
            ),
            'MarketingEligibility?': type(
              type(
                "'ExistingCustomers' | 'NewCustomersOnly' | 'SwitchersOnly' | 'StartUp'",
              ).describe('Specific eligibility for marketing'),
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            'MaxNumberOfAccounts?': type('string').describe(
              'Maximum number of the same prodcut the customer may hold',
            ),
            'MaximumAge?': type('number.integer').describe(
              'Maximum age, in years, allowed to hold the account',
            ),
            'MaximumAgeToOpen?': type('number.integer').describe(
              'Maximum age, in years, to open an account',
            ),
            'MaximumOpeningAmount?': type('boolean').describe(
              'A maximum amount to be deposited at opening',
            ),
            'MinIncomeTurnoverPaidIntoAccount?': type('number.integer').describe(
              'Minimum Income Amount required to paid into the account',
            ),
            'MinimumAge?': type('number.integer').describe(
              'Minimum age, in years, required to hold an account',
            ),
            'MinimumDeposit?': type('boolean').describe(
              'A minimum deposit required to hold this account',
            ),
            'MinimumIncomeFrequency?': type(
              "'AcademicTerm' | 'HalfYearly' | 'Monthly' | 'Quarterly' | 'Weekly' | 'Yearly'",
            ).describe(
              'The frequency that the minimum mentioned before is deposited in the account. Yearly is very important for premium accounts',
            ),
            'MinimumIncomeTurnoverAmount?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Minimum income / Turnover required to hold the product'),
            'MinimumIncomeTurnoverCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('Minimum income / Turnover Currency'),
            'MinimumOperatingBalance?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Minimum Operating Balance'),
            'MinimumOperatingBalanceCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('Minimum Operating Balance currency'),
            'MinimumOperatingBalanceExists?': type('boolean').describe(
              'Is there a Minimum Operating Balance?',
            ),
            'OpeningDepositMaximumAmount?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Maximum Amount to be depositing at opening'),
            'OpeningDepositMaximumCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('The currency of the Minimum Amount to be depositing at opening'),
            'OpeningDepositMinimum?': type('string')
              .and(/^-?\d{1,10}\.\d{1,2}$/)
              .describe('Minimum Amount to be held on account'),
            'OpeningDepositMinimumCurrency?': type('string')
              .and(/[A-Z]{3}/)
              .describe('The currency of the Minimum Amount to be depositing at opening'),
            OtherFinancialHoldingRequired: type('boolean').describe(
              'Indicates that it is necessary to hold another product with the bank in order to be eligible for this product or feature',
            ),
            PreviousBankruptcy: type('boolean').describe(
              'Describes if a previous bankruptcy / insolvency disqualfies for this account Details in ELI-280',
            ),
            ResidencyRestricted: type('boolean').describe(
              "Indicates a customer's residency forms part of the eligibility criteria",
            ),
            'ResidencyRestrictedRegion?': type(
              "'UK' | 'EEA' | 'EU' | 'EFTA' | 'GB - ENG' | 'GB - NIR' | 'GB - SCT' | 'GB - WLS' | 'IRL'",
            ).describe(
              'Indicates a customer must be current resident of a geographic area/country',
            ),
            'SingleJointIncome?': type(
              "'Joint' | 'SoleIncome' | 'SoleOrJoint' | 'Turnover'",
            ).describe(
              'Minimum Income Source. For certain products a minimum income is required. This can be mandated as to the single income or to a joint income. This field describes this',
            ),
            ThirdSectorOrganisations: type('boolean').describe(
              'Is the product available to operate as a Clubs or Societies account?',
            ),
            '+': 'reject',
          }).describe('Eligibility'),
          FeesAndCharges: type(
            type(
              type({
                Fees: type({
                  'DateOfChange?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Date of the change if it refers to future terms'),
                  FeeDetails: type(
                    type(
                      type({
                        FeeDetail: type({
                          'DateOfChange?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Date of the change if it refers to future terms'),
                          FeeSubDetails: type({
                            'FeeAmount?': type('string')
                              .and(/^-?\d{1,10}\.\d{1,2}$/)
                              .describe('Fee in GBP'),
                            FeeFrequency: type
                              .enumerated(
                                'AcademicTerm',
                                'AccountClosing',
                                'AccountOpening',
                                'AtTimeOfLoanRepayment',
                                'ChargingPeriod',
                                'Daily',
                                'EveryFiveBusinessDays',
                                'Item',
                                'Monthly',
                                'OnAccountAnniversary',
                                'PerHour',
                                'PerOccurrence',
                                'PerSheet',
                                'PerTransactionAmount',
                                'PerTransactionPercentage',
                                'Quarterly',
                                'SixMonthly',
                                'StartOfLoan',
                                'StatementMonthly',
                                'Weekly',
                                'Yearly',
                              )
                              .describe('Triggering frequency of the fee'),
                            'FeeHigherTier?': type('number.integer').describe(
                              'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                            ),
                            'FeeLowerTier?': type('number.integer').describe(
                              'Lower occurrence / range boundary e.g. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                            ),
                            'FeeMax?': type('string')
                              .and(/^-?\d{1,10}\.\d{1,2}$/)
                              .describe('Fee in GBP'),
                            'FeeMin?': type('string')
                              .and(/^-?\d{1,10}\.\d{1,2}$/)
                              .describe('Fee in GBP'),
                            'FeeRate?': type('string')
                              .and(/^-?\d{1,3}\.\d{1,4}$/)
                              .describe('% Rate'),
                            'FeesAndChargesNotes?': type('string').describe(
                              'Supplementary information for fees and charges',
                            ),
                            Negotiable: type('boolean').describe(
                              'Indicates that this Fee Rate or Fee Amount is negotiable based on risk or other factor',
                            ),
                            'RepresentativeRate?': type('string')
                              .and(/^-?\d{1,3}\.\d{1,4}$/)
                              .describe('Representative Rate'),
                            '+': 'reject',
                          }).describe('Fee Sub Details'),
                          FeeType: type
                            .enumerated(
                              'Other',
                              'ATMDonation',
                              'ATMDeposATMPaidIn',
                              'ReportCertBalance',
                              'ATMAbroadConVisaCredit',
                              'ATMAbroadConVisaDebit',
                              'ATMCardnetEnvIn',
                              'ATMCashGroupATMCreditCard',
                              'ATMCashNonGroupATMCredittcard',
                              'ATMCashGroupATMDebitCard',
                              'ATMCashNonGroupATMDebitcard',
                              'ATMConGroupATM',
                              'ATMAbroad',
                              'ATMForeignCashDebCard',
                              'ATMAbroadGoldVisaDebit',
                              'ATMSpainCashCard',
                              'ATMSpainDebitCard',
                              'ATMSpainConversionDebitCard',
                              'ATMSpainConversionCashCard',
                              'ATMNonSterlingWithdrawal',
                              'ATMAbroadVisaCredit',
                              'ATMAbroadVisaDebit',
                              'ATMAbroadConVisaGoldDebit',
                              'ATMWidthdrawCash',
                              'BACSOnLineAncilliary',
                              'BACSBatch',
                              'BACSOnLineFile',
                              'BACSFileItem',
                              'BACSOnLineSetup ',
                              'BACSItem',
                              'BACSItemInterbranch',
                              'BACSBulkBatch',
                              'BACSOnLineOverlimit',
                              'BACSOnLinePayment',
                              'BACSRecallItem',
                              'BACSOnLineService',
                              'BACSBulkInternet',
                              'BACSTELDirDebSmartCard',
                              'BACSTELDirDebWebInit',
                              'BACSTELirDebWebInit',
                              'BACSTELDirDebOverlimit',
                              'BACSTELDirDebPayment',
                              'BACSTELDirDebService',
                              'BACSTELDirDebAncilliary',
                              'BACSDirectItemProfile',
                              'BACSTELAncilliary',
                              'BACSTELSmartCard',
                              'BACSTELFile',
                              'BACSTELSetup ',
                              'BACSTELOverlimit',
                              'BACSTELPayment',
                              'BACSTELService',
                              'CHAPSOutBranch',
                              'CHAPSCancellation',
                              'CHAPSOutOnlineDepositAcc',
                              'CHAPSIn',
                              'CHAPSOutInterBank',
                              'CHAPSInterBank',
                              'CHAPSOutPost',
                              'CHAPSOutInterBranch',
                              'CHAPSOut',
                              'CHAPSOutOnline',
                              'CHAPSandForeignPay',
                              'CHAPSOutManual',
                              'CardCardReplacement',
                              'DraftsCounter',
                              'DraftsBankers',
                              'DraftsIntlPayableAbroad',
                              'DraftsLostStolen',
                              'CardPersonalisedCard',
                              'DraftsIntlStoppedCancelled',
                              'EuroChqXLess',
                              'EuroChqXPlus',
                              'FPSOutFutureDated',
                              'FPSOutImmediate',
                              'FPSOut',
                              'FPSOutOwn',
                              'FPSInBranch',
                              'FPSUKPayUrgent',
                              'LegalArticlesReport',
                              'LegalSealing',
                              'LegalBondAndGuarantee',
                              'LegalCourtOrder',
                              'LegalCoSearch',
                              'LegalDepositAssignment',
                              'LegalGuaranteePrep',
                              'LegalLifePolicyPrepCo',
                              'LegalLifePolicyPrepPersonal',
                              'LegalPriorityPariPassu',
                              'LegalSubordinationAgreement',
                              'DirDebDirectDebitAdmin',
                              'DirDebDirectDebitCancel',
                              'IntlPayBIBForeignLimit',
                              'IntlPayCreditTransCust',
                              'IntlPayCreditTransNonCust',
                              'IntlPayUrgentPaymentForeign',
                              'IntlPayExpressMoneyMover',
                              'IntlPayEEAPayUrgent',
                              'IntlPayIrishPayUrgent',
                              'IntlPayEEAPay',
                              'IntlPayForeignIn1CPlus',
                              'IntlPayForeignPaymentInUKAcc',
                              'IntlPayForeignCharge',
                              'IntlPayForeignCancellation',
                              'IntlPayForeignStandardEUEuroBIC',
                              'IntlPayFXFeeRate',
                              'IntlPayForeignInternet',
                              'IntlPayForeign',
                              'IntlPayForeignInbound',
                              'IntlPayFXPaymentOut',
                              'IntlPayForeignInSub1C',
                              'IntlPayFXRate',
                              'IntlPayForeignStandardEUEuroNoBIC',
                              'IntlPayFXPaymentOutIR',
                              'IntlPayFXFee',
                              'IntlPayPurchaseNonSterling',
                              'IntlPayPostPaymentForeign',
                              'IntlPayPurchaseRateNonSterling',
                              'IntlPayPaymentTracing',
                              'IntlPayStandardMoneyMover',
                              'IntlPayMT101Transaction',
                              'IntlPayTransNonSterling',
                              'IntlPayTransRateNonSterling',
                              'IntlPayForeignUrgentEUEuroBIC',
                              'IntlPayForeignUrgentEUEuroNoBIC',
                              'IntlPayUrgentPaymentGroup',
                              'IntlPayUrgentPaymentUK',
                              'IntlPayUSAPayUrgent',
                              'IntlPayCurrencyPurchase',
                              'IntlPayWorldpayPayment',
                              'IntlPayCurrencyWithdraw',
                              'InvPayBankDetailsWrong',
                              'InvPayForeignBCNR',
                              'InvPayForeignRecall',
                              'InvGeneralInq',
                              'InvOldInstruction',
                              'InvPayPaymentRecall',
                              'InvPayReturnDebitXVLess',
                              'InvPayReturnDebitXVPlus',
                              'InvPayStopPayment',
                              'InvPayStandingOrdUnpaid',
                              'SafeKeepAccess',
                              'SafeKeepDeedMedium',
                              'SafeKeepingEnvelope',
                              'SafeKeepingInspection',
                              'SafeKeepingLargeItem',
                              'SafeKeepMultipleItems',
                              'SafeKeepingParcel',
                              'SafeKeepDeedSmall',
                              'SafeKeepOneItem',
                              'SafeKeepSafeCustody',
                              'LoanArrangementFeePC',
                              'LoanArrangement',
                              'LoanEarlyRepayment',
                              'LoanLatePayment',
                              'LoanSMEUnsecuredLoan',
                              'LoanTieredArrangement',
                              'NightSafeNightSafeBankOpen',
                              'NightSafeCreditSub5K',
                              'NightSafeNightSafe',
                              'NightSafeNightSafePaidIn',
                              'OverdraftAnnualReview',
                              'OverdraftTempOverdraft',
                              'OverdraftUnauthorisedBorrowing',
                              'POPostOfficeCounterCredit',
                              'POPostOfficeCashCredit',
                              'POPostOfficeCashOut',
                              'POPostOfficeWithdrawal',
                              'ChqBookTheftLossAllStopped',
                              'ChqIssuedCurrencyAcc',
                              'ChqCopy',
                              'ChqDraft',
                              'ChqIn',
                              'ChqDraftSterling',
                              'ChqOutIssued',
                              'ChqSpecialChqPresentation',
                              'ChqCounterCheque',
                              'ChqChequeswithStatement',
                              'ChqStopped',
                              'ChqTrans',
                              'ChqDraftFX',
                              'ChqForeignCourier',
                              'ChqForeignNegTenThou',
                              'ChqForeignNegHundred',
                              'ChequeForeignBankDivi',
                              'ChqForeignNegFiftyThou',
                              'ChqPensionCheque',
                              'ChequeForeignOtherDivi',
                              'ChqForeignNegFiveThou',
                              'ChqForeignNegMax',
                              'ChqForeignGBPMMDPlus',
                              'ChqGiftCheque',
                              'ChqCounterLodgement',
                              'ChqCashDropLodgement',
                              'ChqChequePhotocopy',
                              'ChqPostOfficeCredit',
                              'ChqPostOfficeChequeCollected',
                              'ChqChequeRetrieval',
                              'ChqReconcilliationPerTrans',
                              'ChqSpecialPresentationCount',
                              'ChqSpecialPresentationPTT',
                              'ChqUnpaidCharge',
                              'ChqUnpaidTransIn',
                              'ChqUnpaidTransOut',
                              'ChqUnpaidCheque',
                              'ReportAuditLetter',
                              'ReportFAXAdviceAdditional',
                              'ReportTelAdviceAdditional',
                              'ReportCreditHistory',
                              'ReportCertInterestDuplicate',
                              'ReportCertInterest',
                              'ReportCreditHistoryAdditionalInYear',
                              'ReportForeignStatusEnqElec',
                              'ReportForeignStatusEnq',
                              'ReportCashBackorInterestAnal',
                              'ReportStatementChqDaily',
                              'ReportStatementChqFortnightly',
                              'ReportStatementChqMonthly',
                              'ReportStatementChqWeekly',
                              'ReportStatementAndDiviChq',
                              'ReportReference',
                              'ReportReferralItem',
                              'ReportStatementByATM',
                              'ReportStatementByBranch',
                              'ReportStatementCopyRegular',
                              'ReportStatusEnquiry',
                              'ReportStatementFrequent',
                              'ReportStatementMonthly',
                              'ReportStatementCopy1',
                              'ReportStatementToBranch',
                              'ReportSMSTextMiniStatementorAlert',
                              'ReportStatementFortnightly',
                              'ReportSMSTextMiniStatementWoM',
                              'ReportSMSTextAlertBalance',
                              'ReportSMSTextAlert',
                              'ReportTaxCert',
                              'ReportWeeklyStatement',
                              'ReportTextMessageBanking',
                              'SEPACancellation',
                              'SEPABranch',
                              'SEPACredit',
                              'SEPADirectDebit',
                              'SEPAIn',
                              'SEPAEuro',
                              'SEPAOut',
                              'SEPAUnpaid',
                              'SEPAWinbitsAnnual Service',
                              'SEPAWinbitsTransaction',
                              'TransBillPaymentBranch',
                              'TransBillCollect',
                              'TransTelephoneBillPayment',
                              'TransBankPayment',
                              'TransBillPaymentTelephone',
                              'TransCorrespondentBankFee',
                              'TransCreditTransferUKDifferent',
                              'TransCreditTransferUKSame',
                              'TransCredit',
                              'TransCreditTransfer',
                              'TransBranchCredit',
                              'TransDebit',
                              'TransDebCardDeb',
                              'TransUKDirDeb',
                              'TransManualDeb',
                              'TransBuyForeignWithGBP',
                              'TransGoodValueReq',
                              'TransSWIFTOutUKForeign',
                              'TransInconpleteInstruction',
                              'TransManualEntries',
                              'TransManualTrans',
                              'TransNonSterling',
                              'TransPOSSaleForeign',
                              'TransPriPaymentPost',
                              'TransPOSSaleUK',
                              'TransReturnPayment',
                              'TransReconciliationPerTrans',
                              'TransStandingOrdAdmin',
                              'TransStandingOrd',
                              'TransStandingOrdManPay',
                              'TransTravellersChqOtherBank',
                              'TransTelBusiPriPaymentForeignToUKAcc',
                              'TransTeleItem',
                              'TransTelBusiPriPaymentToGrpAcc',
                              'TransTravellersChqRate',
                              'TransTransferExGroup',
                              'TransUnauthorisedPaidTrans',
                              'TransUrgentPaymentPostal',
                              'TransUnpaidTrans',
                              'TransTelBusiPriPaymentToNonGrpAcc',
                              'TransSWIFTOutNonEEASterling',
                              'AutoAutoCredit',
                              'AutoAutomatedEntries',
                              'AutoAutoCreditPhoneInet',
                              'AutoAutomatedTrans',
                              'AutoDebitCardCommercial',
                              'AutoFPSAutoCredit',
                              'VisaConvertAbroadForeign',
                              'VisaBureauDeChange',
                              'VisaTravellersChqorCurrency',
                              'OnlineInternetBillPayment',
                              'OnlineBusinessOnlineEuroPayment',
                              'OnlineBusinessOnlineUrgentEuroPayment',
                              'OnlineBusinessOnlineForeignPayment',
                              'OnlineInterbankTransfer',
                              'OnlineInterbankPerTransfer',
                              'OnlineInterbranchTransfer',
                              'OnlineInterbranchPerTransfer',
                              'OnlineSubscriptionMonthly',
                              'OnlineBankingPayment',
                              'OnlineBankingSubscription',
                              'OnlinePOSSale',
                              'OnlinePersonalCustAncillarys',
                              'OnlinePersonalCustService',
                              'OnlinePersonalCustOverlimits',
                              'OnlineReplacementCardReader',
                              'OnlinePersonalCustSetUp',
                              'OnlinePersonalCustTransaction',
                              'OnlinePaymentinGBPtoUK',
                              'OnlineUrgentPayment',
                              'OnlinePaymentinUSDtoUS',
                              'OnlineBulkDirectDebSterling',
                              'ForeignChqSent',
                              'ForeignChqSelf',
                              'ForeignChqEncashment',
                              'ForeignFXInwardsCust',
                              'ForeignFXTransfersROI',
                              'ForeignFXForwardTrans',
                              'ForeignFXTransfersBOI',
                              'ForeignExMaintenance',
                              'ForeignFXInwardsNonCust',
                              'ForeignFXOutwards',
                              'ForeignPurchase',
                              'ForeignStatusRep',
                              'ForeignChqDraft',
                              'ForeignChqCLess',
                              'ForeignChqMLess',
                              'ForeignChqOther',
                              'ForeignChqMPlus',
                              'ForeignChqCCC',
                              'ServiceCAccountFee',
                              'ServiceCAccountFeeMonthly',
                              'ServiceCAccountFeeQuarterly',
                              'ServiceCBalanceHandling',
                              'ServiceCFixedTariff',
                              'ServiceCBusiDepAccBreakage',
                              'ServiceCMonitorDaily',
                              'ServiceCManagementFee',
                              'ServiceCMinimumMonthlyFee',
                              'ServiceCMonitorMonthly',
                              'ServiceCMonitorWeekly',
                              'ServiceCSecurityFee',
                              'ServiceCMT940AccountFirst',
                              'ServiceCMT940AccountSubsequent',
                              'ServiceCOther',
                              'CounterCoinHandling',
                              'CounterCashIn',
                              'CounterCashInNotUs',
                              'CounterCashOut',
                              'CounterCashX',
                              'CounterForeignCashMax',
                              'CounterForeignNoteHandling',
                              'CounterForeignCashOut',
                              'CounterCashFeeRate',
                              'CounterForeignCashOutTx',
                              'CounterCounterLodgement',
                              'CounterCashDropLodgement',
                              'CounterNotesLodged',
                              'CounterNotesOut',
                              'CounterCashInOwn',
                              'CounterPaidTrans',
                              'CounterCashFeePercent',
                            )
                            .describe('A description of the Fee type'),
                          'LengthPromotionalInDays?': type('number.integer').describe(
                            'Describes the length if only a duration is given instead of a date',
                          ),
                          'Other?': type('string').describe('Describe other fee type'),
                          'StartPromotionOrFutureTerms?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Describes the start date'),
                          'StopPromotionOrFutureTerms?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Describes the end date'),
                          '+': 'reject',
                        }).describe('Fee Detail'),
                        FeeSubType: type(
                          "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                        ).describe('Fee Sub Type code'),
                        '+': 'reject',
                      }).describe('Fee Details'),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                  'FeeHigherTier?': type('number.integer').describe(
                    'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                  ),
                  'FeeLowerTier?': type('number.integer').describe(
                    'Lower occurrence / range boundary e.g.. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                  ),
                  'LengthPromotionalInDays?': type('number.integer').describe(
                    'Describes the length if only a duration is given instead of a date',
                  ),
                  'StartPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the start date'),
                  'StopPromotionOrFutureTerms?': type('string')
                    .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .describe('Describes the end date'),
                  '+': 'reject',
                }).describe('Fees'),
                ProductState: type("'FutureMultipleTerms' | 'Promotional' | 'Regular'").describe(
                  'Describes if the offering is promotional or a description of a future state.',
                ),
                '+': 'reject',
              }).describe('Fees And Charges'),
            ).array(),
          ).and(type('unknown[] >= 1')),
          LoanItem: type(
            type({
              CCARegulatedEntity: 'boolean',
              'DateOfChange?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Date of the change if it refers to future terms'),
              IsALowInterestRepaymentStartPossible: 'boolean',
              IsThisAnInterestOnlyLoan: 'boolean',
              'LengthPromotionalInDays?': type('number.integer').describe(
                'Describes the length if only a duration is given instead of a date in days',
              ),
              'LoanPricing?': type(
                type({
                  IndicativeRate: 'string',
                  LoanLengthIncrement: type(
                    "'1 year' | '2 years' | '3 years' | '4 years' | '5 years'",
                  ).describe('Loan Length Increments'),
                  LoanLengthIncrementLower: 'number.integer',
                  LoanLengthIncrementUpper: 'number.integer',
                  LoanSizeBandLower: type('string')
                    .and(/^-?\d{1,10}\.\d{1,2}$/)
                    .describe('Monetary amount without currency'),
                  LoanSizeBandUpper: type('string')
                    .and(/^-?\d{1,10}\.\d{1,2}$/)
                    .describe('Monetary amount without currency'),
                  Negotiable: 'boolean',
                  'RateComparisonType?': type(
                    "'APR' | 'AER' | 'Gross' | 'Net' | 'RepApr'",
                  ).describe('Rate Comparison Type'),
                  RepaymentFrequency: type(
                    type(
                      type(
                        "'Daily' | 'Flexible' | 'Fortnightly' | 'HalfYearly' | 'Monthly' | 'Quarterly' | 'Weekly' | 'Yearly'",
                      ).describe('Repayment Frequency Code'),
                    ).array(),
                  )
                    .and(type('unknown[] >= 1'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  SizeIncrement: type(
                    "'£5000' | '£10000' | '£15000' | '£20000' | '£25000' | 'Other' | 'TierMaximum' | 'TierMinimum'",
                  ).describe(
                    'Identifier for tier only where it has been supplied under Part 8 (article 32 or the CMA order), value reflects upper tier value',
                  ),
                  '+': 'reject',
                }).describe('Loan Pricing'),
              ).array(),
              ProductState: type("'FutureMultipleTerms' | 'Promotional' | 'Regular'").describe(
                'Describes if the offering is promotional or a description of a future state.',
              ),
              'StartPromotionOrFutureTerms?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Describes the start date'),
              'StopPromotionOrFutureTerms?': type('string')
                .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                .describe('Describes the end date'),
              WillTheLoanBePaidInTrancheDrawdowns: 'boolean',
              '+': 'reject',
            }).describe('Loan Item'),
          ).array(),
          MaximumLoanAmount: type('string')
            .and(/^-?\d{1,10}\.\d{1,2}$/)
            .describe('Maximum loan amount'),
          MaximumLoanTerm: type('number.integer').describe('Maximum loan term (Days)'),
          MinimumLoanAmount: type('string')
            .and(/^-?\d{1,10}\.\d{1,2}$/)
            .describe('Minimum loan amount'),
          MinimumLoanTerm: type('number.integer').describe('Minimum term (Days)'),
          Organisation: type({
            Brand: type({
              TrademarkID: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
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
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                  )
                  .describe('Legal Name of the organisation'),
                '+': 'reject',
              }).describe('Organisation Name'),
              '+': 'reject',
            }).describe('Parent organisation'),
            '+': 'reject',
          }).describe('Organisation'),
          PaymentHoliday: type('boolean').describe(
            'Indicates whether a repayment holiday is allowed',
          ),
          ProductDescription: type('string').describe(
            'Description of the product provided by the parent Organisation',
          ),
          ProductIdentifier: type('string').describe(
            'Identifier within the parent organisation for the product. Must be unique in the organisation',
          ),
          ProductName: type('string').describe(
            'The short product or marketing name assigned by the parent organisation',
          ),
          ProductSegment: type(
            type(
              type(
                "'AgricultureSector' | 'AllSegmentsCorporate' | 'Corporate' | 'FixedGroup' | 'FlexibleBusinessLoan' | 'GovernmentScheme' | 'NewCustomersOnly' | 'SmallLoan' | 'SpecialisedSector' | 'SwitchersOnly'",
              ).describe(
                'Marketing or industry segment that the product is applicable for. Gives the sector or segment that the Loan is designed for',
              ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          ProductTypeName: type(
            "'FlexibleBusinessLoan' | 'SmallBusinessLoan' | 'SmeUnsecuredLoan'",
          ).describe('Descriptive code for the product category'),
          ProductURL: type('string.url[]').and(type('unknown[] >= 1')),
          TsandCs: type('string[]')
            .and(type('unknown[] >= 1'))
            .describe('URL provided by the parent organisation which redirects to the T&Cs'),
          '+': 'reject',
        }).describe('SME Loan'),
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
    })['~standard'],
  },
})

export const headUnsecuredSmeLoansHandler = defineHandler({
  header: {
    '~standard': type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })['~standard'],
  },
})
