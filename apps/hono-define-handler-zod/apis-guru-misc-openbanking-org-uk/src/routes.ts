import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getAtmsHandler = defineHandler({
  header: z.object({
    'if-modified-since': z.string().exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(
      z.strictObject({
        ATMID: z
          .string()
          .min(1)
          .max(35)
          .meta({
            description: 'ATM terminal device identification for the acquirer and the issuer',
          }),
        ATMServices: z
          .array(
            z
              .enum([
                'Balance',
                'BillPayments',
                'CashDeposits',
                'CashWithdrawal',
                'CharityDonation',
                'ChequeBookRequest',
                'ChequeDeposits',
                'FastCash',
                'MiniStatement',
                'MobileBankingRegistration',
                'MobilePaymentRegistration',
                'MobilePhoneTopUp',
                'OrderStatement',
                'PINActivation',
                'PINChange',
              ])
              .meta({ description: 'Information about ATM services' }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Information about ATM services' }),
        AccessibilityTypes: z
          .array(
            z
              .enum([
                'AudioCashMachine',
                'AutomaticDoors',
                'ChairAccess',
                'DriveThru',
                'ExternalRamp',
                'InductionLoop',
                'InternalRamp',
                'LevelAccess',
                'LowerLevelCounter',
                'WheelchairAccess',
              ])
              .meta({ description: 'Information about the accessibility' }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Information about the accessibility' })
          .exactOptional(),
        AdditionalATMServices: z
          .array(z.string().min(1).max(350).meta({ description: 'maxLength 350 text' }))
          .meta({ description: 'ATM Service Description' })
          .exactOptional(),
        Address: z
          .strictObject({
            BuildingNumberOrName: z
              .string()
              .min(1)
              .max(350)
              .meta({
                description:
                  'Number or Name that identifies the position of a building on a street',
              })
              .exactOptional(),
            Country: z
              .string()
              .regex(/[A-Z]{2}/)
              .meta({ description: 'Nation with its own government' }),
            CountrySubDivision: z
              .string()
              .min(1)
              .max(35)
              .meta({
                description: 'Identifies a subdivision of a country such as state, region, county',
              })
              .exactOptional(),
            OptionalAddressField: z
              .string()
              .min(1)
              .max(350)
              .meta({ description: 'Directions for customers' })
              .exactOptional(),
            PostCode: z
              .string()
              .min(1)
              .max(16)
              .meta({
                description:
                  'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail',
              }),
            StreetName: z
              .string()
              .min(1)
              .max(70)
              .meta({ description: 'Name of a street or thoroughfare' }),
            TownName: z
              .string()
              .min(1)
              .max(35)
              .meta({
                description:
                  'Name of a built-up area, with defined boundaries, and a local government',
              })
              .exactOptional(),
          })
          .meta({ description: 'Postal Address' }),
        BranchIdentification: z
          .string()
          .min(1)
          .max(35)
          .meta({
            description:
              'Unique and unambiguous identification of a retail branch of a financial institution',
          })
          .exactOptional(),
        Currency: z
          .array(
            z
              .string()
              .regex(/[A-Z]{3}/)
              .meta({ description: 'Active or Historic Currency Code' }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Defines currency type available for dispense' }),
        GeographicLocation: z
          .strictObject({
            Latitude: z
              .string()
              .regex(/^-?\d{1,3}\.\d{1,8}$/)
              .meta({
                description: 'The Latitude measured in decimal format according to ISO 213',
              }),
            Longitude: z
              .string()
              .regex(/^-?\d{1,3}\.\d{1,8}$/)
              .meta({
                description: 'The longitude measured in decimal format according to ISO 213',
              }),
          })
          .meta({ description: 'Geographic Coordinates' }),
        LocationCategory: z
          .enum([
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
          ])
          .meta({ description: 'Indicates the environment of the ATM' })
          .exactOptional(),
        MinimumValueDispensed: z
          .enum(['£5', '£10', '£20', '£50', '£100'])
          .meta({ description: 'Minimum currency denominations usually available' })
          .exactOptional(),
        Organisation: z
          .strictObject({
            Brand: z
              .strictObject({
                TrademarkID: z
                  .string()
                  .min(1)
                  .max(35)
                  .meta({
                    description:
                      'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                  }),
                TrademarkIPOCode: z
                  .enum(['UK', 'EU'])
                  .meta({
                    description:
                      'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                  }),
              })
              .meta({ description: 'Brand' }),
            ParentOrganisation: z
              .strictObject({
                BIC: z
                  .string()
                  .regex(/[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/)
                  .meta({ description: 'The BIC from the organisation' })
                  .exactOptional(),
                LEI: z
                  .string()
                  .regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
                  .meta({ description: 'The LEI ID of the organisation' })
                  .exactOptional(),
                OrganisationName: z
                  .strictObject({
                    LegalName: z
                      .string()
                      .min(1)
                      .max(35)
                      .meta({ description: 'Legal Name of the organisation' }),
                  })
                  .meta({ description: 'Organisation Name' }),
              })
              .meta({ description: 'Parent organisation' }),
          })
          .meta({ description: 'Organisation' }),
        SiteID: z
          .string()
          .min(1)
          .max(35)
          .meta({ description: 'Site identifying code, where ATM is located' })
          .exactOptional(),
        SiteName: z
          .string()
          .min(1)
          .max(35)
          .meta({ description: 'Site identifying name, where ATM is located' })
          .exactOptional(),
        SupportedLanguages: z
          .array(z.string().meta({ description: 'must be ISO 693-2 codes' }))
          .min(1)
          .meta({ description: 'Languages that the ATM supports' }),
      }),
    ),
    meta: z.strictObject({
      Agreement: z.literal(
        'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
      ),
      LastUpdated: z.iso.datetime({ offset: true }),
      License: z
        .literal('https://www.openbanking.org.uk/open-licence')
        .meta({ description: 'Open Banking License' }),
      TermsOfUse: z
        .literal('https://www.openbanking.org.uk/terms')
        .meta({ description: 'Open Banking Terms of Use' }),
      TotalResults: z.int(),
    }),
  }),
})

export const headAtmsHandler = defineHandler({
  header: z.object({
    'if-modified-since': z.string().exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
})

export const getBranchesHandler = defineHandler({
  header: z.object({
    'if-modified-since': z.string().exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(
      z.strictObject({
        ATMAtBranch: z.boolean().meta({ description: 'Indicated whether an ATM is at the branch' }),
        AccessibilityTypes: z
          .enum([
            'AudioCashMachine',
            'AutomaticDoors',
            'ChairAccess',
            'DriveThru',
            'ExternalRamp',
            'InductionLoop',
            'InternalRamp',
            'LevelAccess',
            'LowerLevelCounter',
            'WheelchairAccess',
          ])
          .meta({ description: 'Information about the accessibility' })
          .exactOptional(),
        Address: z
          .strictObject({
            BuildingNumberOrName: z
              .string()
              .min(1)
              .max(350)
              .meta({
                description:
                  'Number or Name that identifies the position of a building on a street',
              })
              .exactOptional(),
            Country: z
              .string()
              .regex(/[A-Z]{2}/)
              .meta({ description: 'Nation with its own government' }),
            CountrySubDivision: z
              .string()
              .min(1)
              .max(35)
              .meta({
                description: 'Identifies a subdivision of a country such as state, region, county',
              })
              .exactOptional(),
            OptionalAddressField: z
              .string()
              .min(1)
              .max(350)
              .meta({ description: 'Directions for customers' })
              .exactOptional(),
            PostCode: z
              .string()
              .min(1)
              .max(16)
              .meta({
                description:
                  'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail',
              })
              .exactOptional(),
            StreetName: z
              .string()
              .min(1)
              .max(70)
              .meta({ description: 'Name of a street or thoroughfare' })
              .exactOptional(),
            TownName: z
              .string()
              .min(1)
              .max(35)
              .meta({
                description:
                  'Name of a built-up area, with defined boundaries, and a local government',
              })
              .exactOptional(),
          })
          .meta({ description: 'Postal Address' }),
        AlternatePhone: z
          .array(
            z
              .strictObject({
                AlternateTelephoneNumber: z
                  .string()
                  .regex(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/)
                  .meta({
                    description:
                      'Collection of information that identifies a phone number, as defined by telecom services.',
                  })
                  .exactOptional(),
                AlternateTelephoneNumberDescription: z
                  .string()
                  .min(1)
                  .max(35)
                  .meta({ description: 'Description of the telephone number' })
                  .exactOptional(),
              })
              .meta({ description: 'Alternative Phone Number' }),
          )
          .exactOptional(),
        ArrivalTime: z
          .string()
          .regex(
            /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
          )
          .meta({ description: 'Time that the mobile branch is scheduled to arrive' })
          .exactOptional(),
        BranchDescription: z
          .string()
          .min(1)
          .max(140)
          .meta({ description: 'Description of the branch' })
          .exactOptional(),
        BranchFacilitiesName: z
          .array(
            z
              .enum(['BusinessITSupport', 'CollectionLockers', 'MeetingRooms', 'Parking', 'Wifi'])
              .meta({ description: 'Information about branch facilities' }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Information about branch facilities' })
          .exactOptional(),
        BranchIdentification: z
          .string()
          .min(1)
          .max(35)
          .meta({
            description:
              'Unique and unambiguous identification of a retail branch of a financial institution',
          }),
        BranchMediatedServiceName: z
          .array(
            z
              .enum([
                'BureauDeChange',
                'BusinessCounter',
                'CardIssuanceFacility',
                'CounterServices',
                'DriveThru',
                'MortgageAdvisor',
                'NightSafe',
                'OnDemandCurrency',
                'PremierCounter',
                'VideoBanking',
                'WheelChairAccess',
              ])
              .meta({ description: 'Information about mediated branch facilities' }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Information about mediated branch facilities' })
          .exactOptional(),
        BranchName: z
          .string()
          .min(1)
          .max(35)
          .meta({
            description:
              'Name by which a party is known and which is usually used to identify that party',
          })
          .exactOptional(),
        BranchOtherFacilities: z
          .array(z.string().min(1).max(350).meta({ description: 'maxLength 350 text' }))
          .meta({ description: 'Any other facilities not mentioned in BranchFacilitiesName' })
          .exactOptional(),
        BranchOtherMediatedServices: z
          .array(z.string().min(1).max(350).meta({ description: 'maxLength 350 text' }))
          .meta({ description: 'Mediated Services not described in BranchMediatedServiceName' })
          .exactOptional(),
        BranchOtherSelfServices: z
          .array(z.string().min(1).max(350).meta({ description: 'maxLength 350 text' }))
          .meta({ description: 'Self Services not described in BranchSelfServeServiceName' })
          .exactOptional(),
        BranchPhoto: z.url().meta({ description: 'Image related to the branch' }).exactOptional(),
        BranchSelfServeServiceName: z
          .array(
            z
              .enum([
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
              ])
              .meta({ description: 'Information about self service branch services' }),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        BranchType: z
          .enum(['Physical', 'Mobile'])
          .meta({ description: 'Information on the type of branch' }),
        CustomerSegment: z
          .array(
            z
              .enum([
                'Business',
                'Corporate',
                'Personal',
                'Premier',
                'Private',
                'Select',
                'SME',
                'Wealth',
              ])
              .meta({ description: 'Customer segment which the branch is able to service' }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Customer segment which the branch is able to service' }),
        DaysOfTheWeek: z
          .string()
          .min(1)
          .max(35)
          .meta({
            description:
              'Description on when the mobile branch is available. e.g. The weekend of Glastonbury festival; or Mondays and during the shrimp season also Wednesdays',
          })
          .exactOptional(),
        DepartureTime: z
          .string()
          .regex(
            /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
          )
          .meta({ description: 'Time that the mobile branch is scheduled to depart' })
          .exactOptional(),
        FaxNumber: z
          .array(
            z
              .string()
              .regex(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/)
              .meta({
                description:
                  'Collection of information that identifies a phone number, as defined by telecom services.',
              }),
          )
          .meta({
            description:
              'Collection of information that identifies a FAX number, as defined by telecom services.',
          })
          .exactOptional(),
        GeographicLocation: z
          .strictObject({
            Latitude: z
              .string()
              .regex(/^-?\d{1,3}\.\d{1,8}$/)
              .meta({
                description: 'The Latitude measured in decimal format according to ISO 213',
              }),
            Longitude: z
              .string()
              .regex(/^-?\d{1,3}\.\d{1,8}$/)
              .meta({
                description: 'The longitude measured in decimal format according to ISO 213',
              }),
          })
          .meta({ description: 'Geographic Coordinates' })
          .exactOptional(),
        OpeningTimes: z
          .array(
            z.object({
              ClosingTime: z
                .string()
                .regex(
                  /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                )
                .meta({
                  description:
                    'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                }),
              OpeningDay: z
                .enum([
                  'Monday',
                  'Tuesday',
                  'Wednesday',
                  'Thursday',
                  'Friday',
                  'Saturday',
                  'Sunday',
                  'Public and Bank Holiday',
                ])
                .meta({ description: 'Day of the week' }),
              OpeningTime: z
                .string()
                .regex(
                  /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                )
                .meta({
                  description:
                    'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                }),
              UnavailableFinishTime: z
                .string()
                .regex(
                  /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                )
                .meta({
                  description:
                    'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                })
                .exactOptional(),
              UnavailableStartTime: z
                .string()
                .regex(
                  /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                )
                .meta({
                  description:
                    'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .meta({ description: 'Branch Opening Times' }),
        Organisation: z
          .strictObject({
            Brand: z
              .strictObject({
                TrademarkID: z
                  .string()
                  .min(1)
                  .max(35)
                  .meta({
                    description:
                      'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                  }),
                TrademarkIPOCode: z
                  .enum(['UK', 'EU'])
                  .meta({
                    description:
                      'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                  }),
              })
              .meta({ description: 'Brand' }),
            ParentOrganisation: z
              .strictObject({
                BIC: z
                  .string()
                  .regex(/[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/)
                  .meta({ description: 'The BIC from the organisation' })
                  .exactOptional(),
                LEI: z
                  .string()
                  .regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
                  .meta({ description: 'The LEI ID of the organisation' })
                  .exactOptional(),
                OrganisationName: z
                  .strictObject({
                    LegalName: z
                      .string()
                      .min(1)
                      .max(35)
                      .meta({ description: 'Legal Name of the organisation' }),
                  })
                  .meta({ description: 'Organisation Name' }),
              })
              .meta({ description: 'Parent organisation' }),
          })
          .meta({ description: 'Organisation' }),
        ParkingLocation: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Place where the mobile branch is located, such as between the news agent and the church.',
          })
          .exactOptional(),
        PlannedBranchClosure: z
          .array(
            z
              .strictObject({
                EndDate: z
                  .string()
                  .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                  .meta({
                    description: 'Date when a branch is due to re-open following temporary closure',
                  })
                  .exactOptional(),
                StartDate: z
                  .string()
                  .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                  .meta({
                    description: 'Date when a branch is due to close temporarily or permanently',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Planned branch closure' }),
          )
          .exactOptional(),
        StopName: z
          .string()
          .min(1)
          .max(15)
          .meta({ description: 'Name of the stop of the mobile branch' })
          .exactOptional(),
        TelephoneNumber: z
          .string()
          .regex(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/)
          .meta({
            description:
              'Collection of information that identifies a phone number, as defined by telecom services.',
          }),
      }),
    ),
    meta: z.strictObject({
      Agreement: z.literal(
        'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
      ),
      LastUpdated: z.iso.datetime({ offset: true }),
      License: z
        .literal('https://www.openbanking.org.uk/open-licence')
        .meta({ description: 'Open Banking License' }),
      TermsOfUse: z
        .literal('https://www.openbanking.org.uk/terms')
        .meta({ description: 'Open Banking Terms of Use' }),
      TotalResults: z.int(),
    }),
  }),
})

export const headBranchesHandler = defineHandler({
  header: z.object({
    'if-modified-since': z.string().exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
})

export const getBusinessCurrentAccountsHandler = defineHandler({
  header: z.object({
    'if-modified-since': z.string().exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(
      z
        .object({
          AccessChannels: z
            .array(
              z
                .enum([
                  'ATM',
                  'Branch',
                  'BusinessCommercialCentre',
                  'CallCentre',
                  'MobileApps',
                  'MobileBanking',
                  'Online',
                  'Phone',
                  'Post',
                  'PostOffice',
                  'RelationshipManager',
                  'Text',
                ])
                .meta({ description: 'Channel' }),
            )
            .min(1)
            .meta({ description: 'Ways to interact with the bank when managing account' }),
          Benefits: z
            .strictObject({
              Benefit: z
                .boolean()
                .meta({ description: 'Describe  one or more benefits if they exist' }),
              BenefitGroup: z
                .array(
                  z
                    .strictObject({
                      BenefitItem: z
                        .strictObject({
                          BenefitDetail: z
                            .array(
                              z
                                .strictObject({
                                  BenefitDescription: z
                                    .string()
                                    .meta({
                                      description: 'A textual explanation of what the benefit is',
                                    })
                                    .exactOptional(),
                                  BenefitID: z
                                    .string()
                                    .meta({
                                      description: 'Unique benefit identifier per organisation',
                                    })
                                    .exactOptional(),
                                  BenefitName: z
                                    .string()
                                    .meta({ description: 'The name of the benefit' })
                                    .exactOptional(),
                                  BenefitType: z
                                    .string()
                                    .meta({
                                      description: 'Type that represents the nature of the benefit',
                                    })
                                    .exactOptional(),
                                  BenefitValue: z
                                    .string()
                                    .meta({
                                      description:
                                        'The value or values permissible for a specific benefit for an individual product representing a product characteristic',
                                    })
                                    .exactOptional(),
                                  Counter: z
                                    .int()
                                    .meta({
                                      description: 'Counter for the criteria (e.g. number of DD)',
                                    })
                                    .exactOptional(),
                                  CriteriaType: z
                                    .array(
                                      z
                                        .enum([
                                          'CashDeposit',
                                          'Deposit',
                                          'DirectDebit',
                                          'InitialDeposit',
                                          'InternetLogon',
                                          'MobileLogon',
                                          'RegularDeposit',
                                        ])
                                        .meta({
                                          description:
                                            'Criteria that is required in order to be eligible for the Benefit',
                                        }),
                                    )
                                    .exactOptional(),
                                  DefaultToAccounts: z
                                    .boolean()
                                    .meta({
                                      description: 'Is the benefit part of the default account',
                                    })
                                    .exactOptional(),
                                  MaximumCriteria: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Maximum amount for the criteria' })
                                    .exactOptional(),
                                  MinimumCriteria: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Minimum amount for the criteria' })
                                    .exactOptional(),
                                  PromotionEndDate: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({
                                      description:
                                        'If the benefit is temporal the end date is when the benefit is no longer applicable',
                                    })
                                    .exactOptional(),
                                  PromotionStartDate: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({
                                      description:
                                        'If the benefit is temporal the start date is when the benefit comes into effect',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Benefit detail' }),
                            )
                            .exactOptional(),
                          DateOfChange: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({
                              description: 'Date of the change if it refers to future terms',
                            })
                            .exactOptional(),
                          LengthPromotionalInDays: z
                            .int()
                            .meta({
                              description:
                                'Describes the length if only a duration is given instead of a date in days',
                            })
                            .exactOptional(),
                          StartPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the start date' })
                            .exactOptional(),
                          StopPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the end date' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Benefit Item' }),
                      BenefitSubType: z
                        .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                        .meta({ description: 'Benefit Subtype Code' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Benefit Interest Group' }),
                )
                .exactOptional(),
            })
            .meta({ description: 'Benefit' }),
          CAPricing: z
            .array(
              z
                .strictObject({
                  CAPricingItem: z
                    .strictObject({
                      DateOfChange: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Date of the change if it refers to future terms' })
                        .exactOptional(),
                      ExchangeRateAdjustment: z
                        .string()
                        .regex(/^-?\d{1,3}\.\d{1,4}$/)
                        .meta({
                          description:
                            'The margin added, by certain card issuers, to the scheme rate in order to arrive at the exchange rate qouted as the reference exchange rate to the cardholder',
                        })
                        .exactOptional(),
                      LengthPromotionalInDays: z
                        .int()
                        .meta({
                          description:
                            'Describes the length if only a duration is given instead of a date',
                        })
                        .exactOptional(),
                      StartPromotionOrFutureTerms: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Describes the start date' })
                        .exactOptional(),
                      StopPromotionOrFutureTerms: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Describes the end date' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Card Pricing' }),
                  ProductState: z
                    .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                    .meta({
                      description:
                        'Describes if the offering is promotional or a description of a future state.',
                    }),
                })
                .meta({ description: 'Card Price' }),
            )
            .min(1),
          CardNotes: z
            .string()
            .meta({ description: 'Optional additional notes to supplement the card details' })
            .exactOptional(),
          CardType: z
            .array(
              z
                .enum([
                  'BasicCard',
                  'BusinessQuickLodgeCard',
                  'Cashcard',
                  'ContactlessCashcard',
                  'ContactlessDebitMastercard',
                  'ContactlessDebitVisa',
                  'DebitMastercard',
                  'VisaDebit',
                  'DepositCard',
                  'OperatorCard',
                  'POCACard',
                ])
                .meta({ description: 'Indicates the card scheme' }),
            )
            .min(1)
            .meta({ description: 'Card Type available' }),
          CardWithdrawalLimit: z
            .string()
            .regex(/^-?\d{1,10}\.\d{1,2}$/)
            .meta({
              description:
                'The daily Limit that a customer can get via the ATM. This describes the default limit rather than the maximum',
            }),
          ChequeBookAvailable: z.boolean().meta({ description: 'Can a chequebook be issued' }),
          Contactless: z
            .boolean()
            .meta({ description: 'Does the card issued have contactless facility' }),
          CreditInterest: z
            .strictObject({
              CreditCharged: z
                .boolean()
                .meta({
                  description:
                    'Is credit paid to the account. The answer will be the condition of all other fields to be filled',
                }),
              CreditInterestGroup: z
                .array(
                  z
                    .strictObject({
                      CreditInterestItem: z
                        .strictObject({
                          CalculationFrequency: z
                            .enum([
                              'Daily',
                              'Weekly',
                              'Monthly',
                              'Quarterly',
                              'Half-Yearly',
                              'Yearly',
                              'Overnight',
                            ])
                            .meta({ description: 'How often is interest applied to account' })
                            .exactOptional(),
                          CalculationMethod: z
                            .enum(['Banded', 'Tiered', 'Whole'])
                            .meta({ description: 'Method for interest calculation' })
                            .exactOptional(),
                          DateOfChange: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({
                              description: 'Date of the change if it refers to future terms',
                            })
                            .exactOptional(),
                          EndDate: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({
                              description:
                                'If interest is charged on a specific date range as end date (often used for promotion)',
                            })
                            .exactOptional(),
                          FixedInterestLength: z
                            .int()
                            .meta({ description: 'Fixed interest length in days' })
                            .exactOptional(),
                          InterestNotes: z
                            .string()
                            .meta({
                              description: 'Additional notes to supplement the interest details',
                            })
                            .exactOptional(),
                          InterestRateType: z
                            .enum(['Fixed', 'Variable'])
                            .meta({ description: 'Credit Interest Payment Rate Type' })
                            .exactOptional(),
                          InterestTiers: z
                            .array(
                              z
                                .strictObject({
                                  APRAERRate: z
                                    .string()
                                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                    .meta({ description: 'AER or APR Rate for comparison' })
                                    .exactOptional(),
                                  DailyChargeForMaximum: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Special charge on tiered overdraft' })
                                    .exactOptional(),
                                  DailyChargeForMinimum: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Special charge on tiered overdraft' })
                                    .exactOptional(),
                                  InterestTier: z
                                    .string()
                                    .meta({ description: 'Identifier for the tier' })
                                    .exactOptional(),
                                  Rate: z
                                    .string()
                                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                    .meta({ description: 'Rate being paid by the bank (gross)' })
                                    .exactOptional(),
                                  RateComparisonType: z
                                    .enum(['APR', 'AER', 'Gross', 'Net', 'RepApr'])
                                    .meta({ description: 'Rate Comparison Type' })
                                    .exactOptional(),
                                  TierValueMaximum: z
                                    .string()
                                    .min(1)
                                    .max(15)
                                    .meta({ description: 'Max Value of interst tier' })
                                    .exactOptional(),
                                  TierValueMinimum: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Lower value of interest tier' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Credit Interest Tiers' }),
                            )
                            .exactOptional(),
                          LengthPromotionalInDays: z
                            .int()
                            .meta({
                              description:
                                'Describes the length if only a duration is given instead of a date',
                            })
                            .exactOptional(),
                          PaymentMethod: z
                            .enum(['Compound', 'PayAway', 'SelfCredit', 'SimpleInterest'])
                            .meta({ description: 'Credit Interest Payment Method Code' })
                            .exactOptional(),
                          StartDate: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({
                              description:
                                'If interest is charged on a specific date range as start date (often used for promotion)',
                            })
                            .exactOptional(),
                          StartPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the start date' })
                            .exactOptional(),
                          StopPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the end date' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Credit Interest item' }),
                      InterestTierSubType: z
                        .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                        .meta({
                          description:
                            'Describes if the offering is promotional, regular or a description of a future state',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Credit Interest Group' }),
                )
                .exactOptional(),
            })
            .meta({ description: 'Credit Interest' }),
          CreditScoringPartOfAccountOpeningForGettingAnAccount: z
            .boolean()
            .meta({
              description:
                'Indicates whether a credit check performed on an inquiry to open an account is submitted',
            }),
          CreditScoringPartOfAccountOpeningForIDVerification: z
            .boolean()
            .meta({
              description:
                'Indicates whether a credit check is used to check the address of a potential new account holder',
            })
            .exactOptional(),
          CreditScoringPartOfAccountOpeningIDVerificationIsAHardOrSoftCreditScore: z
            .array(z.enum(['Hard', 'Soft']).meta({ description: 'Indicates the type of scoring' }))
            .exactOptional(),
          CreditScoringPartOfAccountOpeningIDVerificationText: z
            .array(z.string())
            .meta({ description: 'Details on the specific credit scoring' })
            .exactOptional(),
          CreditScoringPartOfAccountOpeningIsAHardOrSoftCreditScore: z
            .array(z.enum(['Hard', 'Soft']).meta({ description: 'Indicates the type of scoring' }))
            .meta({ description: 'Describes the type of credit scoring' })
            .exactOptional(),
          CreditScoringPartOfAccountOpeningText: z
            .string()
            .meta({ description: 'Details on the specific credit scoring' })
            .exactOptional(),
          Currency: z
            .array(
              z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Active or Historic Currency Code' }),
            )
            .min(1)
            .meta({ description: 'Currency of the Account. Default to GBP at present' }),
          Eligibility: z
            .strictObject({
              AgeRestricted: z
                .boolean()
                .meta({
                  description: "Indicates a customer's age is part of eligibility criteria",
                }),
              AnnualBusinessTurnover: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Annual Business Turnover' })
                .exactOptional(),
              AnnualBusinessTurnoverCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Annual Business Turnover Currency' })
                .exactOptional(),
              Description: z
                .string()
                .meta({ description: 'One paragraph detailing the eligibility' }),
              EligibilityName: z
                .string()
                .meta({
                  description:
                    'Free text description, denotes non standard eligibilities not included in the code list',
                })
                .exactOptional(),
              EligibilityNotes: z
                .string()
                .meta({
                  description:
                    'Optional additional notes to supplement the eligibility conditions. Only used for very specific conditions',
                })
                .exactOptional(),
              EligibilityType: z
                .enum([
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
                ])
                .meta({ description: 'Eligibility type' })
                .exactOptional(),
              IncomeCondition: z
                .string()
                .meta({
                  description:
                    'Stipulates any particular definition of income that applies to the income eligibility and/or method by which income must paid into the account (eg Salary DD)',
                })
                .exactOptional(),
              IncomeTurnoverRelated: z
                .boolean()
                .meta({ description: 'Indicates if eligibility linked to income' }),
              MarketingEligibility: z
                .array(
                  z
                    .enum(['ExistingCustomers', 'NewCustomersOnly', 'SwitchersOnly', 'StartUp'])
                    .meta({ description: 'Specific eligibility for marketing' }),
                )
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
              MaxNumberOfAccounts: z
                .string()
                .meta({ description: 'Maximum number of the same prodcut the customer may hold' })
                .exactOptional(),
              MaximumAge: z
                .int()
                .meta({ description: 'Maximum age, in years, allowed to hold the account' })
                .exactOptional(),
              MaximumAgeToOpen: z
                .int()
                .meta({ description: 'Maximum age, in years, to open an account' })
                .exactOptional(),
              MaximumOpeningAmount: z
                .boolean()
                .meta({ description: 'A maximum amount to be deposited at opening' })
                .exactOptional(),
              MinIncomeTurnoverPaidIntoAccount: z
                .int()
                .meta({ description: 'Minimum Income Amount required to paid into the account' })
                .exactOptional(),
              MinimumAge: z
                .int()
                .meta({ description: 'Minimum age, in years, required to hold an account' })
                .exactOptional(),
              MinimumDeposit: z
                .boolean()
                .meta({ description: 'A minimum deposit required to hold this account' })
                .exactOptional(),
              MinimumIncomeFrequency: z
                .enum(['AcademicTerm', 'HalfYearly', 'Monthly', 'Quarterly', 'Weekly', 'Yearly'])
                .meta({
                  description:
                    'The frequency that the minimum mentioned before is deposited in the account. Yearly is very important for premium accounts',
                })
                .exactOptional(),
              MinimumIncomeTurnoverAmount: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Minimum income / Turnover required to hold the product' })
                .exactOptional(),
              MinimumIncomeTurnoverCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Minimum income / Turnover Currency' })
                .exactOptional(),
              MinimumOperatingBalance: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Minimum Operating Balance' })
                .exactOptional(),
              MinimumOperatingBalanceCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Minimum Operating Balance currency' })
                .exactOptional(),
              MinimumOperatingBalanceExists: z
                .boolean()
                .meta({ description: 'Is there a Minimum Operating Balance?' })
                .exactOptional(),
              OpeningDepositMaximumAmount: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Maximum Amount to be depositing at opening' })
                .exactOptional(),
              OpeningDepositMaximumCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({
                  description: 'The currency of the Minimum Amount to be depositing at opening',
                })
                .exactOptional(),
              OpeningDepositMinimum: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Minimum Amount to be held on account' })
                .exactOptional(),
              OpeningDepositMinimumCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({
                  description: 'The currency of the Minimum Amount to be depositing at opening',
                })
                .exactOptional(),
              OtherFinancialHoldingRequired: z
                .boolean()
                .meta({
                  description:
                    'Indicates that it is necessary to hold another product with the bank in order to be eligible for this product or feature',
                }),
              PreviousBankruptcy: z
                .boolean()
                .meta({
                  description:
                    'Describes if a previous bankruptcy / insolvency disqualfies for this account Details in ELI-280',
                }),
              ResidencyRestricted: z
                .boolean()
                .meta({
                  description:
                    "Indicates a customer's residency forms part of the eligibility criteria",
                }),
              ResidencyRestrictedRegion: z
                .enum([
                  'UK',
                  'EEA',
                  'EU',
                  'EFTA',
                  'GB - ENG',
                  'GB - NIR',
                  'GB - SCT',
                  'GB - WLS',
                  'IRL',
                ])
                .meta({
                  description:
                    'Indicates a customer must be current resident of a geographic area/country',
                })
                .exactOptional(),
              SingleJointIncome: z
                .enum(['Joint', 'SoleIncome', 'SoleOrJoint', 'Turnover'])
                .meta({
                  description:
                    'Minimum Income Source. For certain products a minimum income is required. This can be mandated as to the single income or to a joint income. This field describes this',
                })
                .exactOptional(),
              ThirdSectorOrganisations: z
                .boolean()
                .meta({
                  description:
                    'Is the product available to operate as a Clubs or Societies account?',
                }),
            })
            .meta({ description: 'Eligibility' }),
          Feature: z
            .array(
              z
                .object({
                  DateOfChange: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Date of the change if it refers to future terms' })
                    .exactOptional(),
                  ExistingFeature: z
                    .boolean()
                    .meta({ description: 'Indicates whether the account has any feature' }),
                  FeatureDetails: z
                    .array(
                      z
                        .object({
                          CriteriaType: z
                            .string()
                            .meta({
                              description:
                                'Criteria that is required in order to be eligible for the feature',
                            })
                            .exactOptional(),
                          DateOfChange: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({
                              description: 'Date of the change if it refers to future terms',
                            })
                            .exactOptional(),
                          FeatureDescription: z
                            .string()
                            .meta({ description: 'A textual explanation of what the feature' })
                            .exactOptional(),
                          FeatureName: z
                            .string()
                            .meta({ description: 'The name of the feature' })
                            .exactOptional(),
                          FeatureSubType: z
                            .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                            .meta({ description: '' })
                            .exactOptional(),
                          FeatureType: z
                            .string()
                            .meta({ description: 'Type that represents the nature of the feature' })
                            .exactOptional(),
                          FeatureValue: z
                            .string()
                            .meta({
                              description:
                                'The value or values permissible for a specific feature for an individual product representing a product characteristic',
                            })
                            .exactOptional(),
                          LengthPromotionalInDays: z
                            .int()
                            .meta({
                              description:
                                'Describes the length if only a duration is given instead of a date',
                            })
                            .exactOptional(),
                          StartPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the start date' })
                            .exactOptional(),
                          StopPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the end date' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Feature Details' }),
                    )
                    .meta({ description: 'Feature details' })
                    .exactOptional(),
                  LengthPromotionalInDays: z
                    .int()
                    .meta({
                      description:
                        'Describes the length if only a duration is given instead of a date',
                    })
                    .exactOptional(),
                  ProductState: z
                    .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                    .meta({
                      description:
                        'Describes if the offering is promotional or a description of a future state.',
                    })
                    .exactOptional(),
                  StartPromotionOrFutureTerms: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Describes the start date' })
                    .exactOptional(),
                  StopPromotionOrFutureTerms: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Describes the end date' })
                    .exactOptional(),
                })
                .meta({ description: 'Account Features' }),
            )
            .exactOptional(),
          FeesAndCharges: z
            .array(
              z
                .strictObject({
                  Fees: z
                    .strictObject({
                      DateOfChange: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Date of the change if it refers to future terms' })
                        .exactOptional(),
                      FeeDetails: z
                        .array(
                          z
                            .strictObject({
                              FeeDetail: z
                                .strictObject({
                                  DateOfChange: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({
                                      description:
                                        'Date of the change if it refers to future terms',
                                    })
                                    .exactOptional(),
                                  FeeSubDetails: z
                                    .strictObject({
                                      FeeAmount: z
                                        .string()
                                        .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                        .meta({ description: 'Fee in GBP' })
                                        .exactOptional(),
                                      FeeFrequency: z
                                        .enum([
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
                                        ])
                                        .meta({ description: 'Triggering frequency of the fee' }),
                                      FeeHigherTier: z
                                        .int()
                                        .meta({
                                          description:
                                            'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                                        })
                                        .exactOptional(),
                                      FeeLowerTier: z
                                        .int()
                                        .meta({
                                          description:
                                            'Lower occurrence / range boundary e.g. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                                        })
                                        .exactOptional(),
                                      FeeMax: z
                                        .string()
                                        .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                        .meta({ description: 'Fee in GBP' })
                                        .exactOptional(),
                                      FeeMin: z
                                        .string()
                                        .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                        .meta({ description: 'Fee in GBP' })
                                        .exactOptional(),
                                      FeeRate: z
                                        .string()
                                        .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                        .meta({ description: '% Rate' })
                                        .exactOptional(),
                                      FeesAndChargesNotes: z
                                        .string()
                                        .meta({
                                          description:
                                            'Supplementary information for fees and charges',
                                        })
                                        .exactOptional(),
                                      Negotiable: z
                                        .boolean()
                                        .meta({
                                          description:
                                            'Indicates that this Fee Rate or Fee Amount is negotiable based on risk or other factor',
                                        }),
                                      RepresentativeRate: z
                                        .string()
                                        .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                        .meta({ description: 'Representative Rate' })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'Fee Sub Details' }),
                                  FeeType: z
                                    .enum([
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
                                    ])
                                    .meta({ description: 'A description of the Fee type' }),
                                  LengthPromotionalInDays: z
                                    .int()
                                    .meta({
                                      description:
                                        'Describes the length if only a duration is given instead of a date',
                                    })
                                    .exactOptional(),
                                  Other: z
                                    .string()
                                    .meta({ description: 'Describe other fee type' })
                                    .exactOptional(),
                                  StartPromotionOrFutureTerms: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({ description: 'Describes the start date' })
                                    .exactOptional(),
                                  StopPromotionOrFutureTerms: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({ description: 'Describes the end date' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Fee Detail' }),
                              FeeSubType: z
                                .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                                .meta({ description: 'Fee Sub Type code' }),
                            })
                            .meta({ description: 'Fee Details' }),
                        )
                        .min(1),
                      FeeHigherTier: z
                        .int()
                        .meta({
                          description:
                            'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                        })
                        .exactOptional(),
                      FeeLowerTier: z
                        .int()
                        .meta({
                          description:
                            'Lower occurrence / range boundary e.g.. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                        })
                        .exactOptional(),
                      LengthPromotionalInDays: z
                        .int()
                        .meta({
                          description:
                            'Describes the length if only a duration is given instead of a date',
                        })
                        .exactOptional(),
                      StartPromotionOrFutureTerms: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Describes the start date' })
                        .exactOptional(),
                      StopPromotionOrFutureTerms: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Describes the end date' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Fees' }),
                  ProductState: z
                    .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                    .meta({
                      description:
                        'Describes if the offering is promotional or a description of a future state.',
                    }),
                })
                .meta({ description: 'Fees And Charges' }),
            )
            .min(1),
          InternationalPaymentsSupported: z
            .boolean()
            .meta({ description: 'Indicates that the account supports international payments' }),
          MaximumMonthlyCharge: z
            .string()
            .regex(/^-?\d{1,10}\.\d{1,2}$/)
            .meta({ description: 'The maximum Relevant Charges that could accrue' })
            .exactOptional(),
          MobileWallet: z
            .array(
              z
                .enum([
                  'AndroidPay',
                  'ApplePay',
                  'IssuerMobileApp',
                  'MobileBankingApp',
                  'Other',
                  'PayM',
                  'SamsungPay',
                  'VodafoneWallet',
                ])
                .meta({
                  description:
                    'Mobile wallet supported by this product. A mobile wallet being any electronic device that allows an individual to make electronic commerce transactions',
                }),
            )
            .meta({
              description:
                'Mobile wallet supported by this product. A mobile wallet being any electronic device that allows an individual to make electronic commerce transactions',
            })
            .exactOptional(),
          Organisation: z
            .strictObject({
              Brand: z
                .strictObject({
                  TrademarkID: z
                    .string()
                    .min(1)
                    .max(35)
                    .meta({
                      description:
                        'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                    }),
                  TrademarkIPOCode: z
                    .enum(['UK', 'EU'])
                    .meta({
                      description:
                        'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                    }),
                })
                .meta({ description: 'Brand' }),
              ParentOrganisation: z
                .strictObject({
                  BIC: z
                    .string()
                    .regex(/[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/)
                    .meta({ description: 'The BIC from the organisation' })
                    .exactOptional(),
                  LEI: z
                    .string()
                    .regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
                    .meta({ description: 'The LEI ID of the organisation' })
                    .exactOptional(),
                  OrganisationName: z
                    .strictObject({
                      LegalName: z
                        .string()
                        .min(1)
                        .max(35)
                        .meta({ description: 'Legal Name of the organisation' }),
                    })
                    .meta({ description: 'Organisation Name' }),
                })
                .meta({ description: 'Parent organisation' }),
            })
            .meta({ description: 'Organisation' }),
          Overdraft: z
            .array(
              z
                .strictObject({
                  DateOfChange: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Date of the change if it refers to future terms' })
                    .exactOptional(),
                  FeeChargeNegotiableIndicator: z
                    .enum(['No', 'Yes'])
                    .meta({ description: 'Fee Charge negotiable Indicator' })
                    .exactOptional(),
                  FeesAndCharges: z
                    .array(
                      z
                        .strictObject({
                          FeeChargeAmount: z
                            .string()
                            .regex(/^-?\d{1,10}\.\d{1,2}$/)
                            .meta({ description: 'Charge applied to tier' })
                            .exactOptional(),
                          FeeChargeApplicationFrequency: z
                            .enum([
                              'AcademicTerm',
                              'Daily',
                              'Weekly',
                              'Monthly',
                              'Quarterly',
                              'Half-Yearly',
                              'Yearly',
                              'Overnight',
                              'Other',
                            ])
                            .meta({
                              description: 'Frequency with which the rate, or amount is charged',
                            })
                            .exactOptional(),
                          FeeChargeCalculationFrequency: z
                            .enum([
                              'AcademicTerm',
                              'Daily',
                              'Weekly',
                              'Monthly',
                              'Quarterly',
                              'Half-Yearly',
                              'Yearly',
                              'Overnight',
                              'Other',
                            ])
                            .meta({
                              description: 'Frequency with which the rate, or amount is calculated',
                            })
                            .exactOptional(),
                          FeeChargeOtherApplicationFrequency: z
                            .strictObject({
                              Code: z
                                .string()
                                .length(4)
                                .meta({
                                  description:
                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Description: z
                                .string()
                                .meta({
                                  description:
                                    "Description for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Name: z
                                .string()
                                .min(1)
                                .max(256)
                                .meta({
                                  description:
                                    "Name of 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Other Code Type' })
                            .exactOptional(),
                          FeeChargeOtherCalculationFrequency: z
                            .strictObject({
                              Code: z
                                .string()
                                .length(4)
                                .meta({
                                  description:
                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Description: z
                                .string()
                                .meta({
                                  description:
                                    "Description for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Name: z
                                .string()
                                .min(1)
                                .max(256)
                                .meta({
                                  description:
                                    "Name of 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Other Code Type' })
                            .exactOptional(),
                          FeeChargeOtherType: z
                            .strictObject({
                              Code: z
                                .string()
                                .length(4)
                                .meta({
                                  description:
                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Description: z
                                .string()
                                .meta({
                                  description:
                                    "Description for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Name: z
                                .string()
                                .min(1)
                                .max(256)
                                .meta({
                                  description:
                                    "Name of 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Other Code Type' })
                            .exactOptional(),
                          FeeChargeRate: z
                            .string()
                            .regex(/^-?\d{1,3}\.\d{1,4}$/)
                            .meta({ description: 'Fee charge rate applied to tier' })
                            .exactOptional(),
                          FeeChargeRateOtherType: z
                            .strictObject({
                              Code: z
                                .string()
                                .length(4)
                                .meta({
                                  description:
                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Description: z
                                .string()
                                .meta({
                                  description:
                                    "Description for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Name: z
                                .string()
                                .min(1)
                                .max(256)
                                .meta({
                                  description:
                                    "Name of 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Other Code Type' })
                            .exactOptional(),
                          FeeChargeRateType: z
                            .enum(['Gross', 'Net', 'Other'])
                            .meta({ description: 'Rate type other than EAR' })
                            .exactOptional(),
                          FeeChargeType: z
                            .enum([
                              'Periodic',
                              'Minimum',
                              'Maximum',
                              'Setup',
                              'Review',
                              'Renewal',
                              'MinimumSetup',
                              'MaximumSetup',
                              'Total',
                              'Item',
                              'EmergencyLending',
                              'Other',
                            ])
                            .meta({ description: 'Type of fee or charge' }),
                        })
                        .meta({ description: 'Overdraft Fees Charges' }),
                    )
                    .exactOptional(),
                  LengthPromotionalInDays: z
                    .int()
                    .meta({
                      description:
                        'Describes the length if only a duration is given instead of a date',
                    })
                    .exactOptional(),
                  MaximumMonthlyOverdraftCharge: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({
                      description: 'Maximum Monthly Charge (MMC) for Overdraft fee and charges.',
                    })
                    .exactOptional(),
                  Notes: z.string().meta({ description: 'Notes on the overdraft' }).exactOptional(),
                  OverdraftProductState: z
                    .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                    .meta({
                      description:
                        'Describes if the offering is promotional or a description of a future state.',
                    })
                    .exactOptional(),
                  OverdraftTierBandSet: z
                    .array(
                      z
                        .strictObject({
                          ArrangementOtherType: z
                            .strictObject({
                              Code: z
                                .string()
                                .length(4)
                                .meta({
                                  description:
                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Description: z
                                .string()
                                .meta({
                                  description:
                                    "Description for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Name: z
                                .string()
                                .min(1)
                                .max(256)
                                .meta({
                                  description:
                                    "Name of 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Other Code Type' })
                            .exactOptional(),
                          ArrangementType: z
                            .enum(['Unarranged', 'Arranged', 'Other'])
                            .meta({ description: 'Defines the arrangement of the overdraft' }),
                          BufferAmount: z
                            .string()
                            .regex(/^-?\d{1,10}\.\d{1,2}$/)
                            .meta({ description: 'Amount on overdraft that is prearranged' })
                            .exactOptional(),
                          CMADefinedIndicator: z
                            .boolean()
                            .meta({
                              description:
                                'describes that the tiers and bands are set by the CMA order, as opposed to be set by the banks',
                            }),
                          EAR: z
                            .string()
                            .regex(/^-?\d{1,3}\.\d{1,4}$/)
                            .meta({ description: 'EAR of the Overdraft Set' })
                            .exactOptional(),
                          FeesAndCharges: z
                            .array(
                              z
                                .strictObject({
                                  FeeChargeAmount: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Charge applied to tier' })
                                    .exactOptional(),
                                  FeeChargeApplicationFrequency: z
                                    .enum([
                                      'AcademicTerm',
                                      'Daily',
                                      'Weekly',
                                      'Monthly',
                                      'Quarterly',
                                      'Half-Yearly',
                                      'Yearly',
                                      'Overnight',
                                      'Other',
                                    ])
                                    .meta({
                                      description:
                                        'Frequency with which the rate, or amount is charged',
                                    })
                                    .exactOptional(),
                                  FeeChargeCalculationFrequency: z
                                    .enum([
                                      'AcademicTerm',
                                      'Daily',
                                      'Weekly',
                                      'Monthly',
                                      'Quarterly',
                                      'Half-Yearly',
                                      'Yearly',
                                      'Overnight',
                                      'Other',
                                    ])
                                    .meta({
                                      description:
                                        'Frequency with which the rate, or amount is calculated',
                                    })
                                    .exactOptional(),
                                  FeeChargeOtherApplicationFrequency: z
                                    .strictObject({
                                      Code: z
                                        .string()
                                        .length(4)
                                        .meta({
                                          description:
                                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Description: z
                                        .string()
                                        .meta({
                                          description:
                                            "Description for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Name: z
                                        .string()
                                        .min(1)
                                        .max(256)
                                        .meta({
                                          description:
                                            "Name of 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'Other Code Type' })
                                    .exactOptional(),
                                  FeeChargeOtherCalculationFrequency: z
                                    .strictObject({
                                      Code: z
                                        .string()
                                        .length(4)
                                        .meta({
                                          description:
                                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Description: z
                                        .string()
                                        .meta({
                                          description:
                                            "Description for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Name: z
                                        .string()
                                        .min(1)
                                        .max(256)
                                        .meta({
                                          description:
                                            "Name of 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'Other Code Type' })
                                    .exactOptional(),
                                  FeeChargeOtherType: z
                                    .strictObject({
                                      Code: z
                                        .string()
                                        .length(4)
                                        .meta({
                                          description:
                                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Description: z
                                        .string()
                                        .meta({
                                          description:
                                            "Description for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Name: z
                                        .string()
                                        .min(1)
                                        .max(256)
                                        .meta({
                                          description:
                                            "Name of 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'Other Code Type' })
                                    .exactOptional(),
                                  FeeChargeRate: z
                                    .string()
                                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                    .meta({ description: 'Fee charge rate applied to tier' })
                                    .exactOptional(),
                                  FeeChargeRateOtherType: z
                                    .strictObject({
                                      Code: z
                                        .string()
                                        .length(4)
                                        .meta({
                                          description:
                                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Description: z
                                        .string()
                                        .meta({
                                          description:
                                            "Description for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Name: z
                                        .string()
                                        .min(1)
                                        .max(256)
                                        .meta({
                                          description:
                                            "Name of 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'Other Code Type' })
                                    .exactOptional(),
                                  FeeChargeRateType: z
                                    .enum(['Gross', 'Net', 'Other'])
                                    .meta({ description: 'Rate type other than EAR' })
                                    .exactOptional(),
                                  FeeChargeType: z
                                    .enum([
                                      'Periodic',
                                      'Minimum',
                                      'Maximum',
                                      'Setup',
                                      'Review',
                                      'Renewal',
                                      'MinimumSetup',
                                      'MaximumSetup',
                                      'Total',
                                      'Item',
                                      'EmergencyLending',
                                      'Other',
                                    ])
                                    .meta({ description: 'Type of fee or charge' }),
                                })
                                .meta({ description: 'Overdraft Fees Charges' }),
                            )
                            .meta({ description: 'Type of fee or charge' })
                            .exactOptional(),
                          Notes: z
                            .string()
                            .meta({ description: 'Notes on the Overdraft' })
                            .exactOptional(),
                          OverdraftTierBand: z
                            .array(
                              z
                                .strictObject({
                                  EAR: z
                                    .string()
                                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                    .meta({ description: 'EAR of the Tier' })
                                    .exactOptional(),
                                  FeesAndCharges: z
                                    .array(
                                      z
                                        .strictObject({
                                          FeeChargeAmount: z
                                            .string()
                                            .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                            .meta({ description: 'Charge applied to tier' })
                                            .exactOptional(),
                                          FeeChargeApplicationFrequency: z
                                            .enum([
                                              'AcademicTerm',
                                              'Daily',
                                              'Weekly',
                                              'Monthly',
                                              'Quarterly',
                                              'Half-Yearly',
                                              'Yearly',
                                              'Overnight',
                                              'Other',
                                            ])
                                            .meta({
                                              description:
                                                'Frequency with which the rate, or amount is charged',
                                            })
                                            .exactOptional(),
                                          FeeChargeCalculationFrequency: z
                                            .enum([
                                              'AcademicTerm',
                                              'Daily',
                                              'Weekly',
                                              'Monthly',
                                              'Quarterly',
                                              'Half-Yearly',
                                              'Yearly',
                                              'Overnight',
                                              'Other',
                                            ])
                                            .meta({
                                              description:
                                                'Frequency with which the rate, or amount is calculated',
                                            })
                                            .exactOptional(),
                                          FeeChargeOtherApplicationFrequency: z
                                            .strictObject({
                                              Code: z
                                                .string()
                                                .length(4)
                                                .meta({
                                                  description:
                                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Description: z
                                                .string()
                                                .meta({
                                                  description:
                                                    "Description for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Name: z
                                                .string()
                                                .min(1)
                                                .max(256)
                                                .meta({
                                                  description:
                                                    "Name of 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                            })
                                            .meta({ description: 'Other Code Type' })
                                            .exactOptional(),
                                          FeeChargeOtherCalculationFrequency: z
                                            .strictObject({
                                              Code: z
                                                .string()
                                                .length(4)
                                                .meta({
                                                  description:
                                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Description: z
                                                .string()
                                                .meta({
                                                  description:
                                                    "Description for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Name: z
                                                .string()
                                                .min(1)
                                                .max(256)
                                                .meta({
                                                  description:
                                                    "Name of 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                            })
                                            .meta({ description: 'Other Code Type' })
                                            .exactOptional(),
                                          FeeChargeOtherType: z
                                            .strictObject({
                                              Code: z
                                                .string()
                                                .length(4)
                                                .meta({
                                                  description:
                                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Description: z
                                                .string()
                                                .meta({
                                                  description:
                                                    "Description for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Name: z
                                                .string()
                                                .min(1)
                                                .max(256)
                                                .meta({
                                                  description:
                                                    "Name of 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                            })
                                            .meta({ description: 'Other Code Type' })
                                            .exactOptional(),
                                          FeeChargeRate: z
                                            .string()
                                            .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                            .meta({
                                              description: 'Fee charge rate applied to tier',
                                            })
                                            .exactOptional(),
                                          FeeChargeRateOtherType: z
                                            .strictObject({
                                              Code: z
                                                .string()
                                                .length(4)
                                                .meta({
                                                  description:
                                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Description: z
                                                .string()
                                                .meta({
                                                  description:
                                                    "Description for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Name: z
                                                .string()
                                                .min(1)
                                                .max(256)
                                                .meta({
                                                  description:
                                                    "Name of 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                            })
                                            .meta({ description: 'Other Code Type' })
                                            .exactOptional(),
                                          FeeChargeRateType: z
                                            .enum(['Gross', 'Net', 'Other'])
                                            .meta({ description: 'Rate type other than EAR' })
                                            .exactOptional(),
                                          FeeChargeType: z
                                            .enum([
                                              'Periodic',
                                              'Minimum',
                                              'Maximum',
                                              'Setup',
                                              'Review',
                                              'Renewal',
                                              'MinimumSetup',
                                              'MaximumSetup',
                                              'Total',
                                              'Item',
                                              'EmergencyLending',
                                              'Other',
                                            ])
                                            .meta({ description: 'Type of fee or charge' }),
                                        })
                                        .meta({ description: 'Overdraft Fees Charges' }),
                                    )
                                    .refine((val) => new Set(val).size === val.length)
                                    .exactOptional(),
                                  Notes: z
                                    .string()
                                    .meta({ description: 'Notes on the Overdraft' })
                                    .exactOptional(),
                                  TierBandIdentification: z
                                    .string()
                                    .meta({ description: 'Identification of the tier or band' })
                                    .exactOptional(),
                                  TierValueMaximum: z
                                    .string()
                                    .min(1)
                                    .max(15)
                                    .meta({ description: 'Maximum value of the tier' }),
                                  TierValueMinimum: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Minimum value of the tier' }),
                                })
                                .meta({ description: 'Tiers' }),
                            )
                            .exactOptional(),
                          TierBandSetIdentification: z
                            .string()
                            .meta({ description: 'Identification of the set of tiers or bands' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Tier Bandset' }),
                    )
                    .meta({ description: 'Overdraft Tier Band Set' })
                    .exactOptional(),
                  OverdraftType: z
                    .enum(['Committed', 'OnDemand'])
                    .meta({ description: 'Defines if the overdraft facility is committed ' })
                    .exactOptional(),
                  StartPromotionOrFutureTerms: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Describes the start date' })
                    .exactOptional(),
                  StopPromotionOrFutureTerms: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Describes the end date' })
                    .exactOptional(),
                  Term: z
                    .string()
                    .meta({ description: 'The duration of the overdraft, if it is non permanent' })
                    .exactOptional(),
                })
                .meta({ description: 'Overdraft' }),
            )
            .exactOptional(),
          OverdraftOffered: z
            .boolean()
            .meta({ description: 'Indicates whether an overdraft offered for this account' }),
          ProductDescription: z
            .string()
            .meta({
              description: 'Description of the product provided by the parent organisation',
            }),
          ProductIdentifier: z
            .string()
            .meta({
              description:
                'Identifier within the parent organisation for the product. Must be unique in the organisation',
            }),
          ProductName: z
            .string()
            .meta({
              description:
                'The name of the product used for marketing purposes from a customer perspective. i.e. what the customer would recognise',
            })
            .exactOptional(),
          ProductSegment: z
            .array(
              z
                .enum([
                  'Basic',
                  'Business',
                  'General',
                  'Graduate',
                  'International',
                  'Packaged',
                  'Personal',
                  'Premium',
                  'Reward',
                  'SME',
                  'Student',
                  'YoungAdult',
                  'Youth',
                ])
                .meta({
                  description: 'Marketing or industry segment that the product is designed for',
                }),
            )
            .min(1),
          ProductType: z
            .literal('BCA')
            .meta({ description: 'Descriptive code for the product category' }),
          ProductURL: z
            .array(z.url())
            .min(1)
            .meta({
              description:
                'URL provided by the organisation which redirects to the product (on live products only). There might be more than one product at a given URL',
            }),
          TsandCs: z
            .array(z.string())
            .min(1)
            .meta({
              description:
                'URL provided by the parent organisation which redirects to the current T&Cs',
            }),
        })
        .meta({ description: 'Business current account' }),
    ),
    meta: z.strictObject({
      Agreement: z.literal(
        'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
      ),
      LastUpdated: z.iso.datetime({ offset: true }),
      License: z
        .literal('https://www.openbanking.org.uk/open-licence')
        .meta({ description: 'Open Banking License' }),
      TermsOfUse: z
        .literal('https://www.openbanking.org.uk/terms')
        .meta({ description: 'Open Banking Terms of Use' }),
      TotalResults: z.int(),
    }),
  }),
})

export const headBusinessCurrentAccountsHandler = defineHandler({
  header: z.object({
    'if-modified-since': z.string().exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
})

export const getCommercialCreditCardsHandler = defineHandler({
  header: z.object({
    'if-modified-since': z.string().exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(
      z
        .strictObject({
          Benefits: z
            .strictObject({
              Benefit: z
                .boolean()
                .meta({ description: 'Describe  one or more benefits if they exist' }),
              BenefitGroup: z
                .array(
                  z
                    .strictObject({
                      BenefitItem: z
                        .strictObject({
                          BenefitDetail: z
                            .array(
                              z
                                .strictObject({
                                  BenefitDescription: z
                                    .string()
                                    .meta({
                                      description: 'A textual explanation of what the benefit is',
                                    })
                                    .exactOptional(),
                                  BenefitID: z
                                    .string()
                                    .meta({
                                      description: 'Unique benefit identifier per organisation',
                                    })
                                    .exactOptional(),
                                  BenefitName: z
                                    .string()
                                    .meta({ description: 'The name of the benefit' })
                                    .exactOptional(),
                                  BenefitType: z
                                    .string()
                                    .meta({
                                      description: 'Type that represents the nature of the benefit',
                                    })
                                    .exactOptional(),
                                  BenefitValue: z
                                    .string()
                                    .meta({
                                      description:
                                        'The value or values permissible for a specific benefit for an individual product representing a product characteristic',
                                    })
                                    .exactOptional(),
                                  Counter: z
                                    .int()
                                    .meta({
                                      description: 'Counter for the criteria (e.g. number of DD)',
                                    })
                                    .exactOptional(),
                                  CriteriaType: z
                                    .array(
                                      z
                                        .enum([
                                          'CashDeposit',
                                          'Deposit',
                                          'DirectDebit',
                                          'InitialDeposit',
                                          'InternetLogon',
                                          'MobileLogon',
                                          'RegularDeposit',
                                        ])
                                        .meta({
                                          description:
                                            'Criteria that is required in order to be eligible for the Benefit',
                                        }),
                                    )
                                    .exactOptional(),
                                  DefaultToAccounts: z
                                    .boolean()
                                    .meta({
                                      description: 'Is the benefit part of the default account',
                                    })
                                    .exactOptional(),
                                  MaximumCriteria: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Maximum amount for the criteria' })
                                    .exactOptional(),
                                  MinimumCriteria: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Minimum amount for the criteria' })
                                    .exactOptional(),
                                  PromotionEndDate: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({
                                      description:
                                        'If the benefit is temporal the end date is when the benefit is no longer applicable',
                                    })
                                    .exactOptional(),
                                  PromotionStartDate: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({
                                      description:
                                        'If the benefit is temporal the start date is when the benefit comes into effect',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Benefit detail' }),
                            )
                            .exactOptional(),
                          DateOfChange: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({
                              description: 'Date of the change if it refers to future terms',
                            })
                            .exactOptional(),
                          LengthPromotionalInDays: z
                            .int()
                            .meta({
                              description:
                                'Describes the length if only a duration is given instead of a date in days',
                            })
                            .exactOptional(),
                          StartPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the start date' })
                            .exactOptional(),
                          StopPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the end date' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Benefit Item' }),
                      BenefitSubType: z
                        .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                        .meta({ description: 'Benefit Subtype Code' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Benefit Interest Group' }),
                )
                .exactOptional(),
            })
            .meta({ description: 'Benefit' }),
          Description: z.string().meta({ description: 'Product description' }),
          Details: z
            .strictObject({
              CCSubType: z
                .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                .meta({ description: 'CCC Subtype Code' }),
              CommercialCreditCardItem: z
                .strictObject({
                  APRRate: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({ description: 'Annual Percentage Rate' }),
                  AbilityToSetIndividualLimits: z
                    .boolean()
                    .meta({
                      description:
                        'The ability to set separate limts on different cards in one account',
                    })
                    .exactOptional(),
                  AccessToOnlineDataReportingTool: z
                    .boolean()
                    .meta({
                      description:
                        'Describes whether the account have access to an online tool for reprting on expenditure',
                    }),
                  AllocationofRepayment: z
                    .string()
                    .meta({ description: 'Allocation rules for repayment' })
                    .exactOptional(),
                  AnnualAccountFeeType: z
                    .string()
                    .meta({
                      description:
                        'Details on annual account fee, such as non payable when there is a turnover above a certain sum',
                    })
                    .exactOptional(),
                  AnnualFeeAmount: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({ description: 'Standard fee on the card' }),
                  BalanceTransferInterestRatePeriod: z
                    .enum(['Annual', 'Monthly'])
                    .meta({
                      description:
                        'The period used to define the specific interest rate for balance transfers',
                    })
                    .exactOptional(),
                  BalanceTransferRate: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({ description: 'Balance transfer rate' })
                    .exactOptional(),
                  CardScheme: z
                    .enum(['Cashcard', 'CreditMastercard', 'CreditVisa'])
                    .meta({ description: 'Card Scheme Code' }),
                  CashAdvanceRate: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({ description: 'Cash advance rate' }),
                  CashWithdrawalsAllowed: z
                    .boolean()
                    .meta({ description: 'Describes whether cash withdrawals are allowed' }),
                  CashbackPercent: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({ description: 'Percent of cashback on amount spend' })
                    .exactOptional(),
                  ChequeFeePercent: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({ description: 'Percentage fee on convenience cheques' })
                    .exactOptional(),
                  ConvenienceCheque: z
                    .boolean()
                    .meta({
                      description: 'Describes whether the card account allow convenience cheques',
                    }),
                  DateOfChange: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Date of the change if it refers to future terms' })
                    .exactOptional(),
                  DaysInterestFreeCreditIfPaymentFull: z
                    .int()
                    .meta({
                      description:
                        'Describes how many interest free days are given if the card is fully paid at each term',
                    }),
                  ExchangeRateAdjustment: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({
                      description:
                        'The margin added, by certain card issuers, to the scheme rate in order to arrive at the exchange rate qouted as the reference exchange rate to the cardholder',
                    }),
                  FeesOnCheque: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({ description: 'Percentage fee on a convenince cheques' })
                    .exactOptional(),
                  ForeignCashFee: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({
                      description:
                        'Additional card fee applied to sterling cash withdrawal made abroad',
                    })
                    .exactOptional(),
                  ForeignCashFeeRate: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({
                      description:
                        'Additional card fee rate applied to sterling cash withdrawal made abroad',
                    })
                    .exactOptional(),
                  ForeignPurchaseFee: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({
                      description:
                        'Additional card fee applied to sterling retail transactions made abroad',
                    })
                    .exactOptional(),
                  ForeignPurchaseFeeRate: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({
                      description:
                        'Additional card fee rate applied to sterling retail transactions made abroad',
                    })
                    .exactOptional(),
                  IssuingEmergencyCardsFees: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({ description: 'Amount payable for issuing an emergency card' }),
                  LengthPromotionalInDays: z
                    .int()
                    .meta({
                      description:
                        'Describes the length if only a duration is given instead of a date',
                    })
                    .exactOptional(),
                  MaximumNumberOfCardsPermitted: z
                    .int()
                    .meta({ description: 'The maximum numbers of cards per account' })
                    .exactOptional(),
                  MinimumCreditLimit: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({ description: 'Minimum £500, maximum subject to status' }),
                  MinimumLendingAmount: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({ description: 'The minimum lending available' })
                    .exactOptional(),
                  MinimumRepaymentAmount: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({ description: 'Minimum repayment amount' })
                    .exactOptional(),
                  MinimumRepaymentPercentage: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({ description: 'Minimum repayment as percentage' })
                    .exactOptional(),
                  NonSterlingCashFee: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({
                      description:
                        'An additional fee applied to certain card cash withdrawals. This fee also applies to cash near fees such as gambling',
                    })
                    .exactOptional(),
                  NonSterlingCashFeeRate: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({
                      description:
                        'An additional fee rate applied to certain card cash withdrawals. This fee also applies to cash near fees such as gambling',
                    })
                    .exactOptional(),
                  NonSterlingPurchaseFee: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({
                      description: 'An additional fee applied to certain card retail transactions',
                    })
                    .exactOptional(),
                  NonSterlingPurchaseFeeRate: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({
                      description:
                        'An additional fee rate applied to certain card retail transactions',
                    })
                    .exactOptional(),
                  NonSterlingTransactionFee: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({ description: 'A fee applied to all non-Sterling card transactions' })
                    .exactOptional(),
                  NonSterlingTransactionFeeRate: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({
                      description: 'A fee rate applied to all non-Sterling card transactions',
                    })
                    .exactOptional(),
                  OverLimitFee: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({ description: 'Fee applicable if the card was credited over its limit' })
                    .exactOptional(),
                  PaymentDaysAfterStatement: z
                    .int()
                    .meta({ description: 'How many days after statement is the payment expected' }),
                  PaymentSchemeExchangeFee: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({
                      description:
                        'Any payment network fee applied to some or all non-sterling transactions that the card issuer recover directly from the cardholder',
                    })
                    .exactOptional(),
                  PaymentSchemeExchangeFeeRate: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({
                      description:
                        'Any payment network fee rate applied to some or all non-sterling transactions that the card issuer recover directly from the cardholder',
                    })
                    .exactOptional(),
                  PaymentSchemeExchangeRate: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({
                      description:
                        'The base exchange rate used in settlement of the transaction between issuer and scheme',
                    })
                    .exactOptional(),
                  PurchaseRate: z
                    .string()
                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                    .meta({ description: 'Purchase rate' }),
                  RepaymentFrequency: z
                    .enum([
                      'Daily',
                      'Flexible',
                      'Fortnightly',
                      'HalfYearly',
                      'Monthly',
                      'Quarterly',
                      'Weekly',
                      'Yearly',
                    ])
                    .meta({ description: 'Repayment frequency' }),
                  RepaymentNotes: z
                    .string()
                    .meta({ description: 'Additional notes' })
                    .exactOptional(),
                  StartPromotionOrFutureTerms: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Describes the start date' })
                    .exactOptional(),
                  StatementAtAccountLevel: z
                    .boolean()
                    .meta({
                      description: 'Describes whether there is a statement at account level',
                    }),
                  StatementAtPersonalLevel: z
                    .boolean()
                    .meta({ description: 'Describes whether there is a statement at card level' }),
                  StopPromotionOrFutureTerms: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Describes the end date' })
                    .exactOptional(),
                })
                .meta({ description: 'Commercial Credit Card Item ' }),
            })
            .meta({ description: 'Commercial Credit Card Group ' }),
          Eligibility: z
            .strictObject({
              AgeRestricted: z
                .boolean()
                .meta({
                  description: "Indicates a customer's age is part of eligibility criteria",
                }),
              AnnualBusinessTurnover: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Annual Business Turnover' })
                .exactOptional(),
              AnnualBusinessTurnoverCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Annual Business Turnover Currency' })
                .exactOptional(),
              Description: z
                .string()
                .meta({ description: 'One paragraph detailing the eligibility' }),
              EligibilityName: z
                .string()
                .meta({
                  description:
                    'Free text description, denotes non standard eligibilities not included in the code list',
                })
                .exactOptional(),
              EligibilityNotes: z
                .string()
                .meta({
                  description:
                    'Optional additional notes to supplement the eligibility conditions. Only used for very specific conditions',
                })
                .exactOptional(),
              EligibilityType: z
                .enum([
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
                ])
                .meta({ description: 'Eligibility type' })
                .exactOptional(),
              IncomeCondition: z
                .string()
                .meta({
                  description:
                    'Stipulates any particular definition of income that applies to the income eligibility and/or method by which income must paid into the account (eg Salary DD)',
                })
                .exactOptional(),
              IncomeTurnoverRelated: z
                .boolean()
                .meta({ description: 'Indicates if eligibility linked to income' }),
              MarketingEligibility: z
                .array(
                  z
                    .enum(['ExistingCustomers', 'NewCustomersOnly', 'SwitchersOnly', 'StartUp'])
                    .meta({ description: 'Specific eligibility for marketing' }),
                )
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
              MaxNumberOfAccounts: z
                .string()
                .meta({ description: 'Maximum number of the same prodcut the customer may hold' })
                .exactOptional(),
              MaximumAge: z
                .int()
                .meta({ description: 'Maximum age, in years, allowed to hold the account' })
                .exactOptional(),
              MaximumAgeToOpen: z
                .int()
                .meta({ description: 'Maximum age, in years, to open an account' })
                .exactOptional(),
              MaximumOpeningAmount: z
                .boolean()
                .meta({ description: 'A maximum amount to be deposited at opening' })
                .exactOptional(),
              MinIncomeTurnoverPaidIntoAccount: z
                .int()
                .meta({ description: 'Minimum Income Amount required to paid into the account' })
                .exactOptional(),
              MinimumAge: z
                .int()
                .meta({ description: 'Minimum age, in years, required to hold an account' })
                .exactOptional(),
              MinimumDeposit: z
                .boolean()
                .meta({ description: 'A minimum deposit required to hold this account' })
                .exactOptional(),
              MinimumIncomeFrequency: z
                .enum(['AcademicTerm', 'HalfYearly', 'Monthly', 'Quarterly', 'Weekly', 'Yearly'])
                .meta({
                  description:
                    'The frequency that the minimum mentioned before is deposited in the account. Yearly is very important for premium accounts',
                })
                .exactOptional(),
              MinimumIncomeTurnoverAmount: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Minimum income / Turnover required to hold the product' })
                .exactOptional(),
              MinimumIncomeTurnoverCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Minimum income / Turnover Currency' })
                .exactOptional(),
              MinimumOperatingBalance: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Minimum Operating Balance' })
                .exactOptional(),
              MinimumOperatingBalanceCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Minimum Operating Balance currency' })
                .exactOptional(),
              MinimumOperatingBalanceExists: z
                .boolean()
                .meta({ description: 'Is there a Minimum Operating Balance?' })
                .exactOptional(),
              OpeningDepositMaximumAmount: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Maximum Amount to be depositing at opening' })
                .exactOptional(),
              OpeningDepositMaximumCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({
                  description: 'The currency of the Minimum Amount to be depositing at opening',
                })
                .exactOptional(),
              OpeningDepositMinimum: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Minimum Amount to be held on account' })
                .exactOptional(),
              OpeningDepositMinimumCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({
                  description: 'The currency of the Minimum Amount to be depositing at opening',
                })
                .exactOptional(),
              OtherFinancialHoldingRequired: z
                .boolean()
                .meta({
                  description:
                    'Indicates that it is necessary to hold another product with the bank in order to be eligible for this product or feature',
                }),
              PreviousBankruptcy: z
                .boolean()
                .meta({
                  description:
                    'Describes if a previous bankruptcy / insolvency disqualfies for this account Details in ELI-280',
                }),
              ResidencyRestricted: z
                .boolean()
                .meta({
                  description:
                    "Indicates a customer's residency forms part of the eligibility criteria",
                }),
              ResidencyRestrictedRegion: z
                .enum([
                  'UK',
                  'EEA',
                  'EU',
                  'EFTA',
                  'GB - ENG',
                  'GB - NIR',
                  'GB - SCT',
                  'GB - WLS',
                  'IRL',
                ])
                .meta({
                  description:
                    'Indicates a customer must be current resident of a geographic area/country',
                })
                .exactOptional(),
              SingleJointIncome: z
                .enum(['Joint', 'SoleIncome', 'SoleOrJoint', 'Turnover'])
                .meta({
                  description:
                    'Minimum Income Source. For certain products a minimum income is required. This can be mandated as to the single income or to a joint income. This field describes this',
                })
                .exactOptional(),
              ThirdSectorOrganisations: z
                .boolean()
                .meta({
                  description:
                    'Is the product available to operate as a Clubs or Societies account?',
                }),
            })
            .meta({ description: 'Eligibility' }),
          KeyFeatures: z.string().meta({ description: 'Product key features' }),
          Organisation: z
            .strictObject({
              Brand: z
                .strictObject({
                  TrademarkID: z
                    .string()
                    .min(1)
                    .max(35)
                    .meta({
                      description:
                        'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                    }),
                  TrademarkIPOCode: z
                    .enum(['UK', 'EU'])
                    .meta({
                      description:
                        'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                    }),
                })
                .meta({ description: 'Brand' }),
              ParentOrganisation: z
                .strictObject({
                  BIC: z
                    .string()
                    .regex(/[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/)
                    .meta({ description: 'The BIC from the organisation' })
                    .exactOptional(),
                  LEI: z
                    .string()
                    .regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
                    .meta({ description: 'The LEI ID of the organisation' })
                    .exactOptional(),
                  OrganisationName: z
                    .strictObject({
                      LegalName: z
                        .string()
                        .min(1)
                        .max(35)
                        .meta({ description: 'Legal Name of the organisation' }),
                    })
                    .meta({ description: 'Organisation Name' }),
                })
                .meta({ description: 'Parent organisation' }),
            })
            .meta({ description: 'Organisation' }),
          OtherKeyFeatures: z
            .string()
            .meta({ description: 'Additional Features of the card' })
            .exactOptional(),
          PaymentHoliday: z
            .boolean()
            .meta({ description: 'Indicates whether a payment holiday is possible' }),
          PaymentHolidayDescription: z
            .string()
            .meta({ description: 'Detailed description on the payment holiday if available' })
            .exactOptional(),
          ProductIdentifier: z
            .string()
            .meta({
              description:
                'Identifier within the parent organisation for the product. Must be unique in the organisation',
            }),
          ProductName: z.string().meta({ description: 'Name of the Commercial Credit Card' }),
          ProductSegment: z
            .array(
              z
                .enum(['Cashback', 'Corporate', 'General', 'Reward', 'SME'])
                .meta({
                  description: 'Marketing or industry segment that the product is designed for',
                }),
            )
            .meta({ description: 'Marketing or industry segment that the product is designed for' })
            .exactOptional(),
          ProductType: z
            .literal('CommercialCreditCards')
            .meta({ description: 'Descriptive code for the product category' }),
          ProductURL: z
            .array(z.url())
            .min(1)
            .meta({
              description:
                'URL provided by the organisation which redirects to the product (on live products only). There might be more than one product at a given URL',
            }),
          TsandCs: z
            .array(z.string())
            .min(1)
            .meta({
              description:
                'URL provided by the parent organisation which redirects to the current T&Cs. Only applies on live products',
            }),
        })
        .meta({ description: 'Commercial Credit Card' }),
    ),
    meta: z.strictObject({
      Agreement: z.literal(
        'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
      ),
      LastUpdated: z.iso.datetime({ offset: true }),
      License: z
        .literal('https://www.openbanking.org.uk/open-licence')
        .meta({ description: 'Open Banking License' }),
      TermsOfUse: z
        .literal('https://www.openbanking.org.uk/terms')
        .meta({ description: 'Open Banking Terms of Use' }),
      TotalResults: z.int(),
    }),
  }),
})

export const headCommercialCreditCardsHandler = defineHandler({
  header: z.object({
    'if-modified-since': z.string().exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
})

export const getPersonalCurrentAccountsHandler = defineHandler({
  header: z.object({
    'if-modified-since': z.string().exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(
      z
        .object({
          AccessChannels: z
            .array(
              z
                .enum([
                  'ATM',
                  'Branch',
                  'BusinessCommercialCentre',
                  'CallCentre',
                  'MobileApps',
                  'MobileBanking',
                  'Online',
                  'Phone',
                  'Post',
                  'PostOffice',
                  'RelationshipManager',
                  'Text',
                ])
                .meta({ description: 'Channel' }),
            )
            .min(1)
            .meta({ description: 'Ways to interact with the bank when managing account' }),
          Benefits: z
            .strictObject({
              Benefit: z
                .boolean()
                .meta({ description: 'Describe  one or more benefits if they exist' }),
              BenefitGroup: z
                .array(
                  z
                    .strictObject({
                      BenefitItem: z
                        .strictObject({
                          BenefitDetail: z
                            .array(
                              z
                                .strictObject({
                                  BenefitDescription: z
                                    .string()
                                    .meta({
                                      description: 'A textual explanation of what the benefit is',
                                    })
                                    .exactOptional(),
                                  BenefitID: z
                                    .string()
                                    .meta({
                                      description: 'Unique benefit identifier per organisation',
                                    })
                                    .exactOptional(),
                                  BenefitName: z
                                    .string()
                                    .meta({ description: 'The name of the benefit' })
                                    .exactOptional(),
                                  BenefitType: z
                                    .string()
                                    .meta({
                                      description: 'Type that represents the nature of the benefit',
                                    })
                                    .exactOptional(),
                                  BenefitValue: z
                                    .string()
                                    .meta({
                                      description:
                                        'The value or values permissible for a specific benefit for an individual product representing a product characteristic',
                                    })
                                    .exactOptional(),
                                  Counter: z
                                    .int()
                                    .meta({
                                      description: 'Counter for the criteria (e.g. number of DD)',
                                    })
                                    .exactOptional(),
                                  CriteriaType: z
                                    .array(
                                      z
                                        .enum([
                                          'CashDeposit',
                                          'Deposit',
                                          'DirectDebit',
                                          'InitialDeposit',
                                          'InternetLogon',
                                          'MobileLogon',
                                          'RegularDeposit',
                                        ])
                                        .meta({
                                          description:
                                            'Criteria that is required in order to be eligible for the Benefit',
                                        }),
                                    )
                                    .exactOptional(),
                                  DefaultToAccounts: z
                                    .boolean()
                                    .meta({
                                      description: 'Is the benefit part of the default account',
                                    })
                                    .exactOptional(),
                                  MaximumCriteria: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Maximum amount for the criteria' })
                                    .exactOptional(),
                                  MinimumCriteria: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Minimum amount for the criteria' })
                                    .exactOptional(),
                                  PromotionEndDate: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({
                                      description:
                                        'If the benefit is temporal the end date is when the benefit is no longer applicable',
                                    })
                                    .exactOptional(),
                                  PromotionStartDate: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({
                                      description:
                                        'If the benefit is temporal the start date is when the benefit comes into effect',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Benefit detail' }),
                            )
                            .exactOptional(),
                          DateOfChange: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({
                              description: 'Date of the change if it refers to future terms',
                            })
                            .exactOptional(),
                          LengthPromotionalInDays: z
                            .int()
                            .meta({
                              description:
                                'Describes the length if only a duration is given instead of a date in days',
                            })
                            .exactOptional(),
                          StartPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the start date' })
                            .exactOptional(),
                          StopPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the end date' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Benefit Item' }),
                      BenefitSubType: z
                        .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                        .meta({ description: 'Benefit Subtype Code' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Benefit Interest Group' }),
                )
                .exactOptional(),
            })
            .meta({ description: 'Benefit' }),
          CAPricing: z
            .array(
              z
                .strictObject({
                  CAPricingItem: z
                    .strictObject({
                      DateOfChange: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Date of the change if it refers to future terms' })
                        .exactOptional(),
                      ExchangeRateAdjustment: z
                        .string()
                        .regex(/^-?\d{1,3}\.\d{1,4}$/)
                        .meta({
                          description:
                            'The margin added, by certain card issuers, to the scheme rate in order to arrive at the exchange rate qouted as the reference exchange rate to the cardholder',
                        })
                        .exactOptional(),
                      LengthPromotionalInDays: z
                        .int()
                        .meta({
                          description:
                            'Describes the length if only a duration is given instead of a date',
                        })
                        .exactOptional(),
                      StartPromotionOrFutureTerms: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Describes the start date' })
                        .exactOptional(),
                      StopPromotionOrFutureTerms: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Describes the end date' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Card Pricing' }),
                  ProductState: z
                    .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                    .meta({
                      description:
                        'Describes if the offering is promotional or a description of a future state.',
                    }),
                })
                .meta({ description: 'Card Price' }),
            )
            .min(1),
          CardNotes: z
            .string()
            .meta({ description: 'Optional additional notes to supplement the card details' })
            .exactOptional(),
          CardType: z
            .array(
              z
                .enum([
                  'BasicCard',
                  'BusinessQuickLodgeCard',
                  'Cashcard',
                  'ContactlessCashcard',
                  'ContactlessDebitMastercard',
                  'ContactlessDebitVisa',
                  'DebitMastercard',
                  'VisaDebit',
                  'DepositCard',
                  'OperatorCard',
                  'POCACard',
                ])
                .meta({ description: 'Indicates the card scheme' }),
            )
            .min(1)
            .meta({ description: 'Card Type available' }),
          CardWithdrawalLimit: z
            .string()
            .regex(/^-?\d{1,10}\.\d{1,2}$/)
            .meta({
              description:
                'The daily Limit that a customer can get via the ATM. This describes the default limit rather than the maximum',
            }),
          ChequeBookAvailable: z.boolean().meta({ description: 'Can a chequebook be issued' }),
          Contactless: z
            .boolean()
            .meta({ description: 'Does the card issued have contactless facility' }),
          CreditInterest: z
            .strictObject({
              CreditCharged: z
                .boolean()
                .meta({
                  description:
                    'Is credit paid to the account. The answer will be the condition of all other fields to be filled',
                }),
              CreditInterestGroup: z
                .array(
                  z
                    .strictObject({
                      CreditInterestItem: z
                        .strictObject({
                          CalculationFrequency: z
                            .enum([
                              'Daily',
                              'Weekly',
                              'Monthly',
                              'Quarterly',
                              'Half-Yearly',
                              'Yearly',
                              'Overnight',
                            ])
                            .meta({ description: 'How often is interest applied to account' })
                            .exactOptional(),
                          CalculationMethod: z
                            .enum(['Banded', 'Tiered', 'Whole'])
                            .meta({ description: 'Method for interest calculation' })
                            .exactOptional(),
                          DateOfChange: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({
                              description: 'Date of the change if it refers to future terms',
                            })
                            .exactOptional(),
                          EndDate: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({
                              description:
                                'If interest is charged on a specific date range as end date (often used for promotion)',
                            })
                            .exactOptional(),
                          FixedInterestLength: z
                            .int()
                            .meta({ description: 'Fixed interest length in days' })
                            .exactOptional(),
                          InterestNotes: z
                            .string()
                            .meta({
                              description: 'Additional notes to supplement the interest details',
                            })
                            .exactOptional(),
                          InterestRateType: z
                            .enum(['Fixed', 'Variable'])
                            .meta({ description: 'Credit Interest Payment Rate Type' })
                            .exactOptional(),
                          InterestTiers: z
                            .array(
                              z
                                .strictObject({
                                  APRAERRate: z
                                    .string()
                                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                    .meta({ description: 'AER or APR Rate for comparison' })
                                    .exactOptional(),
                                  DailyChargeForMaximum: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Special charge on tiered overdraft' })
                                    .exactOptional(),
                                  DailyChargeForMinimum: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Special charge on tiered overdraft' })
                                    .exactOptional(),
                                  InterestTier: z
                                    .string()
                                    .meta({ description: 'Identifier for the tier' })
                                    .exactOptional(),
                                  Rate: z
                                    .string()
                                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                    .meta({ description: 'Rate being paid by the bank (gross)' })
                                    .exactOptional(),
                                  RateComparisonType: z
                                    .enum(['APR', 'AER', 'Gross', 'Net', 'RepApr'])
                                    .meta({ description: 'Rate Comparison Type' })
                                    .exactOptional(),
                                  TierValueMaximum: z
                                    .string()
                                    .min(1)
                                    .max(15)
                                    .meta({ description: 'Max Value of interst tier' })
                                    .exactOptional(),
                                  TierValueMinimum: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Lower value of interest tier' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Credit Interest Tiers' }),
                            )
                            .exactOptional(),
                          LengthPromotionalInDays: z
                            .int()
                            .meta({
                              description:
                                'Describes the length if only a duration is given instead of a date',
                            })
                            .exactOptional(),
                          PaymentMethod: z
                            .enum(['Compound', 'PayAway', 'SelfCredit', 'SimpleInterest'])
                            .meta({ description: 'Credit Interest Payment Method Code' })
                            .exactOptional(),
                          StartDate: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({
                              description:
                                'If interest is charged on a specific date range as start date (often used for promotion)',
                            })
                            .exactOptional(),
                          StartPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the start date' })
                            .exactOptional(),
                          StopPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the end date' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Credit Interest item' }),
                      InterestTierSubType: z
                        .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                        .meta({
                          description:
                            'Describes if the offering is promotional, regular or a description of a future state',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Credit Interest Group' }),
                )
                .exactOptional(),
            })
            .meta({ description: 'Credit Interest' }),
          CreditScoringPartOfAccountOpeningForGettingAnAccount: z
            .boolean()
            .meta({
              description:
                'Indicates whether a credit check performed on an inquiry to open an account is submitted',
            }),
          CreditScoringPartOfAccountOpeningForIDVerification: z
            .boolean()
            .meta({
              description:
                'Indicates whether a credit check is used to check the address of a potential new account holder',
            })
            .exactOptional(),
          CreditScoringPartOfAccountOpeningIDVerificationIsAHardOrSoftCreditScore: z
            .array(z.enum(['Hard', 'Soft']).meta({ description: 'Indicates the type of scoring' }))
            .exactOptional(),
          CreditScoringPartOfAccountOpeningIDVerificationText: z
            .array(z.string())
            .meta({ description: 'Details on the specific credit scoring' })
            .exactOptional(),
          CreditScoringPartOfAccountOpeningIsAHardOrSoftCreditScore: z
            .array(z.enum(['Hard', 'Soft']).meta({ description: 'Indicates the type of scoring' }))
            .meta({ description: 'Describes the type of credit scoring' })
            .exactOptional(),
          CreditScoringPartOfAccountOpeningText: z
            .string()
            .meta({ description: 'Details on the specific credit scoring' })
            .exactOptional(),
          Currency: z
            .array(
              z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Active or Historic Currency Code' }),
            )
            .min(1)
            .meta({ description: 'Currency of the Account. Default to GBP at present' }),
          Eligibility: z
            .strictObject({
              AgeRestricted: z
                .boolean()
                .meta({
                  description: "Indicates a customer's age is part of eligibility criteria",
                }),
              AnnualBusinessTurnover: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Annual Business Turnover' })
                .exactOptional(),
              AnnualBusinessTurnoverCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Annual Business Turnover Currency' })
                .exactOptional(),
              Description: z
                .string()
                .meta({ description: 'One paragraph detailing the eligibility' }),
              EligibilityName: z
                .string()
                .meta({
                  description:
                    'Free text description, denotes non standard eligibilities not included in the code list',
                })
                .exactOptional(),
              EligibilityNotes: z
                .string()
                .meta({
                  description:
                    'Optional additional notes to supplement the eligibility conditions. Only used for very specific conditions',
                })
                .exactOptional(),
              EligibilityType: z
                .enum([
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
                ])
                .meta({ description: 'Eligibility type' })
                .exactOptional(),
              IncomeCondition: z
                .string()
                .meta({
                  description:
                    'Stipulates any particular definition of income that applies to the income eligibility and/or method by which income must paid into the account (eg Salary DD)',
                })
                .exactOptional(),
              IncomeTurnoverRelated: z
                .boolean()
                .meta({ description: 'Indicates if eligibility linked to income' }),
              MarketingEligibility: z
                .array(
                  z
                    .enum(['ExistingCustomers', 'NewCustomersOnly', 'SwitchersOnly', 'StartUp'])
                    .meta({ description: 'Specific eligibility for marketing' }),
                )
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
              MaxNumberOfAccounts: z
                .string()
                .meta({ description: 'Maximum number of the same prodcut the customer may hold' })
                .exactOptional(),
              MaximumAge: z
                .int()
                .meta({ description: 'Maximum age, in years, allowed to hold the account' })
                .exactOptional(),
              MaximumAgeToOpen: z
                .int()
                .meta({ description: 'Maximum age, in years, to open an account' })
                .exactOptional(),
              MaximumOpeningAmount: z
                .boolean()
                .meta({ description: 'A maximum amount to be deposited at opening' })
                .exactOptional(),
              MinIncomeTurnoverPaidIntoAccount: z
                .int()
                .meta({ description: 'Minimum Income Amount required to paid into the account' })
                .exactOptional(),
              MinimumAge: z
                .int()
                .meta({ description: 'Minimum age, in years, required to hold an account' })
                .exactOptional(),
              MinimumDeposit: z
                .boolean()
                .meta({ description: 'A minimum deposit required to hold this account' })
                .exactOptional(),
              MinimumIncomeFrequency: z
                .enum(['AcademicTerm', 'HalfYearly', 'Monthly', 'Quarterly', 'Weekly', 'Yearly'])
                .meta({
                  description:
                    'The frequency that the minimum mentioned before is deposited in the account. Yearly is very important for premium accounts',
                })
                .exactOptional(),
              MinimumIncomeTurnoverAmount: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Minimum income / Turnover required to hold the product' })
                .exactOptional(),
              MinimumIncomeTurnoverCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Minimum income / Turnover Currency' })
                .exactOptional(),
              MinimumOperatingBalance: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Minimum Operating Balance' })
                .exactOptional(),
              MinimumOperatingBalanceCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Minimum Operating Balance currency' })
                .exactOptional(),
              MinimumOperatingBalanceExists: z
                .boolean()
                .meta({ description: 'Is there a Minimum Operating Balance?' })
                .exactOptional(),
              OpeningDepositMaximumAmount: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Maximum Amount to be depositing at opening' })
                .exactOptional(),
              OpeningDepositMaximumCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({
                  description: 'The currency of the Minimum Amount to be depositing at opening',
                })
                .exactOptional(),
              OpeningDepositMinimum: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Minimum Amount to be held on account' })
                .exactOptional(),
              OpeningDepositMinimumCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({
                  description: 'The currency of the Minimum Amount to be depositing at opening',
                })
                .exactOptional(),
              OtherFinancialHoldingRequired: z
                .boolean()
                .meta({
                  description:
                    'Indicates that it is necessary to hold another product with the bank in order to be eligible for this product or feature',
                }),
              PreviousBankruptcy: z
                .boolean()
                .meta({
                  description:
                    'Describes if a previous bankruptcy / insolvency disqualfies for this account Details in ELI-280',
                }),
              ResidencyRestricted: z
                .boolean()
                .meta({
                  description:
                    "Indicates a customer's residency forms part of the eligibility criteria",
                }),
              ResidencyRestrictedRegion: z
                .enum([
                  'UK',
                  'EEA',
                  'EU',
                  'EFTA',
                  'GB - ENG',
                  'GB - NIR',
                  'GB - SCT',
                  'GB - WLS',
                  'IRL',
                ])
                .meta({
                  description:
                    'Indicates a customer must be current resident of a geographic area/country',
                })
                .exactOptional(),
              SingleJointIncome: z
                .enum(['Joint', 'SoleIncome', 'SoleOrJoint', 'Turnover'])
                .meta({
                  description:
                    'Minimum Income Source. For certain products a minimum income is required. This can be mandated as to the single income or to a joint income. This field describes this',
                })
                .exactOptional(),
              ThirdSectorOrganisations: z
                .boolean()
                .meta({
                  description:
                    'Is the product available to operate as a Clubs or Societies account?',
                }),
            })
            .meta({ description: 'Eligibility' }),
          Feature: z
            .array(
              z
                .object({
                  DateOfChange: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Date of the change if it refers to future terms' })
                    .exactOptional(),
                  ExistingFeature: z
                    .boolean()
                    .meta({ description: 'Indicates whether the account has any feature' }),
                  FeatureDetails: z
                    .array(
                      z
                        .object({
                          CriteriaType: z
                            .string()
                            .meta({
                              description:
                                'Criteria that is required in order to be eligible for the feature',
                            })
                            .exactOptional(),
                          DateOfChange: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({
                              description: 'Date of the change if it refers to future terms',
                            })
                            .exactOptional(),
                          FeatureDescription: z
                            .string()
                            .meta({ description: 'A textual explanation of what the feature' })
                            .exactOptional(),
                          FeatureName: z
                            .string()
                            .meta({ description: 'The name of the feature' })
                            .exactOptional(),
                          FeatureSubType: z
                            .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                            .meta({ description: '' })
                            .exactOptional(),
                          FeatureType: z
                            .string()
                            .meta({ description: 'Type that represents the nature of the feature' })
                            .exactOptional(),
                          FeatureValue: z
                            .string()
                            .meta({
                              description:
                                'The value or values permissible for a specific feature for an individual product representing a product characteristic',
                            })
                            .exactOptional(),
                          LengthPromotionalInDays: z
                            .int()
                            .meta({
                              description:
                                'Describes the length if only a duration is given instead of a date',
                            })
                            .exactOptional(),
                          StartPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the start date' })
                            .exactOptional(),
                          StopPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the end date' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Feature Details' }),
                    )
                    .meta({ description: 'Feature details' })
                    .exactOptional(),
                  LengthPromotionalInDays: z
                    .int()
                    .meta({
                      description:
                        'Describes the length if only a duration is given instead of a date',
                    })
                    .exactOptional(),
                  ProductState: z
                    .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                    .meta({
                      description:
                        'Describes if the offering is promotional or a description of a future state.',
                    })
                    .exactOptional(),
                  StartPromotionOrFutureTerms: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Describes the start date' })
                    .exactOptional(),
                  StopPromotionOrFutureTerms: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Describes the end date' })
                    .exactOptional(),
                })
                .meta({ description: 'Account Features' }),
            )
            .exactOptional(),
          FeesAndCharges: z
            .array(
              z
                .strictObject({
                  Fees: z
                    .strictObject({
                      DateOfChange: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Date of the change if it refers to future terms' })
                        .exactOptional(),
                      FeeDetails: z
                        .array(
                          z
                            .strictObject({
                              FeeDetail: z
                                .strictObject({
                                  DateOfChange: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({
                                      description:
                                        'Date of the change if it refers to future terms',
                                    })
                                    .exactOptional(),
                                  FeeSubDetails: z
                                    .strictObject({
                                      FeeAmount: z
                                        .string()
                                        .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                        .meta({ description: 'Fee in GBP' })
                                        .exactOptional(),
                                      FeeFrequency: z
                                        .enum([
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
                                        ])
                                        .meta({ description: 'Triggering frequency of the fee' }),
                                      FeeHigherTier: z
                                        .int()
                                        .meta({
                                          description:
                                            'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                                        })
                                        .exactOptional(),
                                      FeeLowerTier: z
                                        .int()
                                        .meta({
                                          description:
                                            'Lower occurrence / range boundary e.g. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                                        })
                                        .exactOptional(),
                                      FeeMax: z
                                        .string()
                                        .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                        .meta({ description: 'Fee in GBP' })
                                        .exactOptional(),
                                      FeeMin: z
                                        .string()
                                        .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                        .meta({ description: 'Fee in GBP' })
                                        .exactOptional(),
                                      FeeRate: z
                                        .string()
                                        .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                        .meta({ description: '% Rate' })
                                        .exactOptional(),
                                      FeesAndChargesNotes: z
                                        .string()
                                        .meta({
                                          description:
                                            'Supplementary information for fees and charges',
                                        })
                                        .exactOptional(),
                                      Negotiable: z
                                        .boolean()
                                        .meta({
                                          description:
                                            'Indicates that this Fee Rate or Fee Amount is negotiable based on risk or other factor',
                                        }),
                                      RepresentativeRate: z
                                        .string()
                                        .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                        .meta({ description: 'Representative Rate' })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'Fee Sub Details' }),
                                  FeeType: z
                                    .enum([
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
                                    ])
                                    .meta({ description: 'A description of the Fee type' }),
                                  LengthPromotionalInDays: z
                                    .int()
                                    .meta({
                                      description:
                                        'Describes the length if only a duration is given instead of a date',
                                    })
                                    .exactOptional(),
                                  Other: z
                                    .string()
                                    .meta({ description: 'Describe other fee type' })
                                    .exactOptional(),
                                  StartPromotionOrFutureTerms: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({ description: 'Describes the start date' })
                                    .exactOptional(),
                                  StopPromotionOrFutureTerms: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({ description: 'Describes the end date' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Fee Detail' }),
                              FeeSubType: z
                                .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                                .meta({ description: 'Fee Sub Type code' }),
                            })
                            .meta({ description: 'Fee Details' }),
                        )
                        .min(1),
                      FeeHigherTier: z
                        .int()
                        .meta({
                          description:
                            'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                        })
                        .exactOptional(),
                      FeeLowerTier: z
                        .int()
                        .meta({
                          description:
                            'Lower occurrence / range boundary e.g.. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                        })
                        .exactOptional(),
                      LengthPromotionalInDays: z
                        .int()
                        .meta({
                          description:
                            'Describes the length if only a duration is given instead of a date',
                        })
                        .exactOptional(),
                      StartPromotionOrFutureTerms: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Describes the start date' })
                        .exactOptional(),
                      StopPromotionOrFutureTerms: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Describes the end date' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Fees' }),
                  ProductState: z
                    .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                    .meta({
                      description:
                        'Describes if the offering is promotional or a description of a future state.',
                    }),
                })
                .meta({ description: 'Fees And Charges' }),
            )
            .min(1),
          InternationalPaymentsSupported: z
            .boolean()
            .meta({ description: 'Indicates that the account supports international payments' }),
          MaximumMonthlyCharge: z
            .string()
            .regex(/^-?\d{1,10}\.\d{1,2}$/)
            .meta({ description: 'The maximum Relevant Charges that could accrue' })
            .exactOptional(),
          MobileWallet: z
            .array(
              z
                .enum([
                  'AndroidPay',
                  'ApplePay',
                  'IssuerMobileApp',
                  'MobileBankingApp',
                  'Other',
                  'PayM',
                  'SamsungPay',
                  'VodafoneWallet',
                ])
                .meta({
                  description:
                    'Mobile wallet supported by this product. A mobile wallet being any electronic device that allows an individual to make electronic commerce transactions',
                }),
            )
            .meta({
              description:
                'Mobile wallet supported by this product. A mobile wallet being any electronic device that allows an individual to make electronic commerce transactions',
            })
            .exactOptional(),
          Organisation: z
            .strictObject({
              Brand: z
                .strictObject({
                  TrademarkID: z
                    .string()
                    .min(1)
                    .max(35)
                    .meta({
                      description:
                        'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                    }),
                  TrademarkIPOCode: z
                    .enum(['UK', 'EU'])
                    .meta({
                      description:
                        'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                    }),
                })
                .meta({ description: 'Brand' }),
              ParentOrganisation: z
                .strictObject({
                  BIC: z
                    .string()
                    .regex(/[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/)
                    .meta({ description: 'The BIC from the organisation' })
                    .exactOptional(),
                  LEI: z
                    .string()
                    .regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
                    .meta({ description: 'The LEI ID of the organisation' })
                    .exactOptional(),
                  OrganisationName: z
                    .strictObject({
                      LegalName: z
                        .string()
                        .min(1)
                        .max(35)
                        .meta({ description: 'Legal Name of the organisation' }),
                    })
                    .meta({ description: 'Organisation Name' }),
                })
                .meta({ description: 'Parent organisation' }),
            })
            .meta({ description: 'Organisation' }),
          Overdraft: z
            .array(
              z
                .strictObject({
                  DateOfChange: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Date of the change if it refers to future terms' })
                    .exactOptional(),
                  FeeChargeNegotiableIndicator: z
                    .enum(['No', 'Yes'])
                    .meta({ description: 'Fee Charge negotiable Indicator' })
                    .exactOptional(),
                  FeesAndCharges: z
                    .array(
                      z
                        .strictObject({
                          FeeChargeAmount: z
                            .string()
                            .regex(/^-?\d{1,10}\.\d{1,2}$/)
                            .meta({ description: 'Charge applied to tier' })
                            .exactOptional(),
                          FeeChargeApplicationFrequency: z
                            .enum([
                              'AcademicTerm',
                              'Daily',
                              'Weekly',
                              'Monthly',
                              'Quarterly',
                              'Half-Yearly',
                              'Yearly',
                              'Overnight',
                              'Other',
                            ])
                            .meta({
                              description: 'Frequency with which the rate, or amount is charged',
                            })
                            .exactOptional(),
                          FeeChargeCalculationFrequency: z
                            .enum([
                              'AcademicTerm',
                              'Daily',
                              'Weekly',
                              'Monthly',
                              'Quarterly',
                              'Half-Yearly',
                              'Yearly',
                              'Overnight',
                              'Other',
                            ])
                            .meta({
                              description: 'Frequency with which the rate, or amount is calculated',
                            })
                            .exactOptional(),
                          FeeChargeOtherApplicationFrequency: z
                            .strictObject({
                              Code: z
                                .string()
                                .length(4)
                                .meta({
                                  description:
                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Description: z
                                .string()
                                .meta({
                                  description:
                                    "Description for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Name: z
                                .string()
                                .min(1)
                                .max(256)
                                .meta({
                                  description:
                                    "Name of 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Other Code Type' })
                            .exactOptional(),
                          FeeChargeOtherCalculationFrequency: z
                            .strictObject({
                              Code: z
                                .string()
                                .length(4)
                                .meta({
                                  description:
                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Description: z
                                .string()
                                .meta({
                                  description:
                                    "Description for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Name: z
                                .string()
                                .min(1)
                                .max(256)
                                .meta({
                                  description:
                                    "Name of 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Other Code Type' })
                            .exactOptional(),
                          FeeChargeOtherType: z
                            .strictObject({
                              Code: z
                                .string()
                                .length(4)
                                .meta({
                                  description:
                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Description: z
                                .string()
                                .meta({
                                  description:
                                    "Description for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Name: z
                                .string()
                                .min(1)
                                .max(256)
                                .meta({
                                  description:
                                    "Name of 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Other Code Type' })
                            .exactOptional(),
                          FeeChargeRate: z
                            .string()
                            .regex(/^-?\d{1,3}\.\d{1,4}$/)
                            .meta({ description: 'Fee charge rate applied to tier' })
                            .exactOptional(),
                          FeeChargeRateOtherType: z
                            .strictObject({
                              Code: z
                                .string()
                                .length(4)
                                .meta({
                                  description:
                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Description: z
                                .string()
                                .meta({
                                  description:
                                    "Description for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Name: z
                                .string()
                                .min(1)
                                .max(256)
                                .meta({
                                  description:
                                    "Name of 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Other Code Type' })
                            .exactOptional(),
                          FeeChargeRateType: z
                            .enum(['Gross', 'Net', 'Other'])
                            .meta({ description: 'Rate type other than EAR' })
                            .exactOptional(),
                          FeeChargeType: z
                            .enum([
                              'Periodic',
                              'Minimum',
                              'Maximum',
                              'Setup',
                              'Review',
                              'Renewal',
                              'MinimumSetup',
                              'MaximumSetup',
                              'Total',
                              'Item',
                              'EmergencyLending',
                              'Other',
                            ])
                            .meta({ description: 'Type of fee or charge' }),
                        })
                        .meta({ description: 'Overdraft Fees Charges' }),
                    )
                    .exactOptional(),
                  LengthPromotionalInDays: z
                    .int()
                    .meta({
                      description:
                        'Describes the length if only a duration is given instead of a date',
                    })
                    .exactOptional(),
                  MaximumMonthlyOverdraftCharge: z
                    .string()
                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                    .meta({
                      description: 'Maximum Monthly Charge (MMC) for Overdraft fee and charges.',
                    })
                    .exactOptional(),
                  Notes: z.string().meta({ description: 'Notes on the overdraft' }).exactOptional(),
                  OverdraftProductState: z
                    .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                    .meta({
                      description:
                        'Describes if the offering is promotional or a description of a future state.',
                    })
                    .exactOptional(),
                  OverdraftTierBandSet: z
                    .array(
                      z
                        .strictObject({
                          ArrangementOtherType: z
                            .strictObject({
                              Code: z
                                .string()
                                .length(4)
                                .meta({
                                  description:
                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Description: z
                                .string()
                                .meta({
                                  description:
                                    "Description for 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                              Name: z
                                .string()
                                .min(1)
                                .max(256)
                                .meta({
                                  description:
                                    "Name of 'Other' code set value applicable to specified attribute",
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Other Code Type' })
                            .exactOptional(),
                          ArrangementType: z
                            .enum(['Unarranged', 'Arranged', 'Other'])
                            .meta({ description: 'Defines the arrangement of the overdraft' }),
                          BufferAmount: z
                            .string()
                            .regex(/^-?\d{1,10}\.\d{1,2}$/)
                            .meta({ description: 'Amount on overdraft that is prearranged' })
                            .exactOptional(),
                          CMADefinedIndicator: z
                            .boolean()
                            .meta({
                              description:
                                'describes that the tiers and bands are set by the CMA order, as opposed to be set by the banks',
                            }),
                          EAR: z
                            .string()
                            .regex(/^-?\d{1,3}\.\d{1,4}$/)
                            .meta({ description: 'EAR of the Overdraft Set' })
                            .exactOptional(),
                          FeesAndCharges: z
                            .array(
                              z
                                .strictObject({
                                  FeeChargeAmount: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Charge applied to tier' })
                                    .exactOptional(),
                                  FeeChargeApplicationFrequency: z
                                    .enum([
                                      'AcademicTerm',
                                      'Daily',
                                      'Weekly',
                                      'Monthly',
                                      'Quarterly',
                                      'Half-Yearly',
                                      'Yearly',
                                      'Overnight',
                                      'Other',
                                    ])
                                    .meta({
                                      description:
                                        'Frequency with which the rate, or amount is charged',
                                    })
                                    .exactOptional(),
                                  FeeChargeCalculationFrequency: z
                                    .enum([
                                      'AcademicTerm',
                                      'Daily',
                                      'Weekly',
                                      'Monthly',
                                      'Quarterly',
                                      'Half-Yearly',
                                      'Yearly',
                                      'Overnight',
                                      'Other',
                                    ])
                                    .meta({
                                      description:
                                        'Frequency with which the rate, or amount is calculated',
                                    })
                                    .exactOptional(),
                                  FeeChargeOtherApplicationFrequency: z
                                    .strictObject({
                                      Code: z
                                        .string()
                                        .length(4)
                                        .meta({
                                          description:
                                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Description: z
                                        .string()
                                        .meta({
                                          description:
                                            "Description for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Name: z
                                        .string()
                                        .min(1)
                                        .max(256)
                                        .meta({
                                          description:
                                            "Name of 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'Other Code Type' })
                                    .exactOptional(),
                                  FeeChargeOtherCalculationFrequency: z
                                    .strictObject({
                                      Code: z
                                        .string()
                                        .length(4)
                                        .meta({
                                          description:
                                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Description: z
                                        .string()
                                        .meta({
                                          description:
                                            "Description for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Name: z
                                        .string()
                                        .min(1)
                                        .max(256)
                                        .meta({
                                          description:
                                            "Name of 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'Other Code Type' })
                                    .exactOptional(),
                                  FeeChargeOtherType: z
                                    .strictObject({
                                      Code: z
                                        .string()
                                        .length(4)
                                        .meta({
                                          description:
                                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Description: z
                                        .string()
                                        .meta({
                                          description:
                                            "Description for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Name: z
                                        .string()
                                        .min(1)
                                        .max(256)
                                        .meta({
                                          description:
                                            "Name of 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'Other Code Type' })
                                    .exactOptional(),
                                  FeeChargeRate: z
                                    .string()
                                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                    .meta({ description: 'Fee charge rate applied to tier' })
                                    .exactOptional(),
                                  FeeChargeRateOtherType: z
                                    .strictObject({
                                      Code: z
                                        .string()
                                        .length(4)
                                        .meta({
                                          description:
                                            "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Description: z
                                        .string()
                                        .meta({
                                          description:
                                            "Description for 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                      Name: z
                                        .string()
                                        .min(1)
                                        .max(256)
                                        .meta({
                                          description:
                                            "Name of 'Other' code set value applicable to specified attribute",
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'Other Code Type' })
                                    .exactOptional(),
                                  FeeChargeRateType: z
                                    .enum(['Gross', 'Net', 'Other'])
                                    .meta({ description: 'Rate type other than EAR' })
                                    .exactOptional(),
                                  FeeChargeType: z
                                    .enum([
                                      'Periodic',
                                      'Minimum',
                                      'Maximum',
                                      'Setup',
                                      'Review',
                                      'Renewal',
                                      'MinimumSetup',
                                      'MaximumSetup',
                                      'Total',
                                      'Item',
                                      'EmergencyLending',
                                      'Other',
                                    ])
                                    .meta({ description: 'Type of fee or charge' }),
                                })
                                .meta({ description: 'Overdraft Fees Charges' }),
                            )
                            .meta({ description: 'Type of fee or charge' })
                            .exactOptional(),
                          Notes: z
                            .string()
                            .meta({ description: 'Notes on the Overdraft' })
                            .exactOptional(),
                          OverdraftTierBand: z
                            .array(
                              z
                                .strictObject({
                                  EAR: z
                                    .string()
                                    .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                    .meta({ description: 'EAR of the Tier' })
                                    .exactOptional(),
                                  FeesAndCharges: z
                                    .array(
                                      z
                                        .strictObject({
                                          FeeChargeAmount: z
                                            .string()
                                            .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                            .meta({ description: 'Charge applied to tier' })
                                            .exactOptional(),
                                          FeeChargeApplicationFrequency: z
                                            .enum([
                                              'AcademicTerm',
                                              'Daily',
                                              'Weekly',
                                              'Monthly',
                                              'Quarterly',
                                              'Half-Yearly',
                                              'Yearly',
                                              'Overnight',
                                              'Other',
                                            ])
                                            .meta({
                                              description:
                                                'Frequency with which the rate, or amount is charged',
                                            })
                                            .exactOptional(),
                                          FeeChargeCalculationFrequency: z
                                            .enum([
                                              'AcademicTerm',
                                              'Daily',
                                              'Weekly',
                                              'Monthly',
                                              'Quarterly',
                                              'Half-Yearly',
                                              'Yearly',
                                              'Overnight',
                                              'Other',
                                            ])
                                            .meta({
                                              description:
                                                'Frequency with which the rate, or amount is calculated',
                                            })
                                            .exactOptional(),
                                          FeeChargeOtherApplicationFrequency: z
                                            .strictObject({
                                              Code: z
                                                .string()
                                                .length(4)
                                                .meta({
                                                  description:
                                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Description: z
                                                .string()
                                                .meta({
                                                  description:
                                                    "Description for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Name: z
                                                .string()
                                                .min(1)
                                                .max(256)
                                                .meta({
                                                  description:
                                                    "Name of 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                            })
                                            .meta({ description: 'Other Code Type' })
                                            .exactOptional(),
                                          FeeChargeOtherCalculationFrequency: z
                                            .strictObject({
                                              Code: z
                                                .string()
                                                .length(4)
                                                .meta({
                                                  description:
                                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Description: z
                                                .string()
                                                .meta({
                                                  description:
                                                    "Description for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Name: z
                                                .string()
                                                .min(1)
                                                .max(256)
                                                .meta({
                                                  description:
                                                    "Name of 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                            })
                                            .meta({ description: 'Other Code Type' })
                                            .exactOptional(),
                                          FeeChargeOtherType: z
                                            .strictObject({
                                              Code: z
                                                .string()
                                                .length(4)
                                                .meta({
                                                  description:
                                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Description: z
                                                .string()
                                                .meta({
                                                  description:
                                                    "Description for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Name: z
                                                .string()
                                                .min(1)
                                                .max(256)
                                                .meta({
                                                  description:
                                                    "Name of 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                            })
                                            .meta({ description: 'Other Code Type' })
                                            .exactOptional(),
                                          FeeChargeRate: z
                                            .string()
                                            .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                            .meta({
                                              description: 'Fee charge rate applied to tier',
                                            })
                                            .exactOptional(),
                                          FeeChargeRateOtherType: z
                                            .strictObject({
                                              Code: z
                                                .string()
                                                .length(4)
                                                .meta({
                                                  description:
                                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Description: z
                                                .string()
                                                .meta({
                                                  description:
                                                    "Description for 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                              Name: z
                                                .string()
                                                .min(1)
                                                .max(256)
                                                .meta({
                                                  description:
                                                    "Name of 'Other' code set value applicable to specified attribute",
                                                })
                                                .exactOptional(),
                                            })
                                            .meta({ description: 'Other Code Type' })
                                            .exactOptional(),
                                          FeeChargeRateType: z
                                            .enum(['Gross', 'Net', 'Other'])
                                            .meta({ description: 'Rate type other than EAR' })
                                            .exactOptional(),
                                          FeeChargeType: z
                                            .enum([
                                              'Periodic',
                                              'Minimum',
                                              'Maximum',
                                              'Setup',
                                              'Review',
                                              'Renewal',
                                              'MinimumSetup',
                                              'MaximumSetup',
                                              'Total',
                                              'Item',
                                              'EmergencyLending',
                                              'Other',
                                            ])
                                            .meta({ description: 'Type of fee or charge' }),
                                        })
                                        .meta({ description: 'Overdraft Fees Charges' }),
                                    )
                                    .refine((val) => new Set(val).size === val.length)
                                    .exactOptional(),
                                  Notes: z
                                    .string()
                                    .meta({ description: 'Notes on the Overdraft' })
                                    .exactOptional(),
                                  TierBandIdentification: z
                                    .string()
                                    .meta({ description: 'Identification of the tier or band' })
                                    .exactOptional(),
                                  TierValueMaximum: z
                                    .string()
                                    .min(1)
                                    .max(15)
                                    .meta({ description: 'Maximum value of the tier' }),
                                  TierValueMinimum: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Minimum value of the tier' }),
                                })
                                .meta({ description: 'Tiers' }),
                            )
                            .exactOptional(),
                          TierBandSetIdentification: z
                            .string()
                            .meta({ description: 'Identification of the set of tiers or bands' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Tier Bandset' }),
                    )
                    .meta({ description: 'Overdraft Tier Band Set' })
                    .exactOptional(),
                  OverdraftType: z
                    .enum(['Committed', 'OnDemand'])
                    .meta({ description: 'Defines if the overdraft facility is committed ' })
                    .exactOptional(),
                  StartPromotionOrFutureTerms: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Describes the start date' })
                    .exactOptional(),
                  StopPromotionOrFutureTerms: z
                    .string()
                    .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                    .meta({ description: 'Describes the end date' })
                    .exactOptional(),
                  Term: z
                    .string()
                    .meta({ description: 'The duration of the overdraft, if it is non permanent' })
                    .exactOptional(),
                })
                .meta({ description: 'Overdraft' }),
            )
            .exactOptional(),
          OverdraftOffered: z
            .boolean()
            .meta({ description: 'Indicates whether an overdraft offered for this account' }),
          ProductDescription: z
            .string()
            .meta({
              description: 'Description of the product provided by the parent organisation',
            }),
          ProductIdentifier: z
            .string()
            .meta({
              description:
                'Identifier within the parent organisation for the product. Must be unique in the organisation',
            }),
          ProductName: z
            .string()
            .meta({
              description:
                'The name of the product used for marketing purposes from a customer perspective. i.e. what the customer would recognise',
            })
            .exactOptional(),
          ProductSegment: z
            .array(
              z
                .enum([
                  'Basic',
                  'Business',
                  'General',
                  'Graduate',
                  'International',
                  'Packaged',
                  'Personal',
                  'Premium',
                  'Reward',
                  'SME',
                  'Student',
                  'YoungAdult',
                  'Youth',
                ])
                .meta({
                  description: 'Marketing or industry segment that the product is designed for',
                }),
            )
            .min(1),
          ProductType: z
            .literal('PCA')
            .meta({ description: 'Descriptive code for the product category' }),
          ProductURL: z
            .array(z.url())
            .min(1)
            .meta({
              description:
                'URL provided by the organisation which redirects to the product (on live products only). There might be more than one product at a given URL',
            }),
          TsandCs: z
            .array(z.string())
            .min(1)
            .meta({
              description:
                'URL provided by the parent organisation which redirects to the current T&Cs',
            }),
        })
        .meta({ description: 'Personal Current Account' }),
    ),
    meta: z.strictObject({
      Agreement: z.literal(
        'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
      ),
      LastUpdated: z.iso.datetime({ offset: true }),
      License: z
        .literal('https://www.openbanking.org.uk/open-licence')
        .meta({ description: 'Open Banking License' }),
      TermsOfUse: z
        .literal('https://www.openbanking.org.uk/terms')
        .meta({ description: 'Open Banking Terms of Use' }),
      TotalResults: z.int(),
    }),
  }),
})

export const headPersonalCurrentAccountsHandler = defineHandler({
  header: z.object({
    'if-modified-since': z.string().exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
})

export const getUnsecuredSmeLoansHandler = defineHandler({
  header: z.object({
    'if-modified-since': z.string().exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(
      z
        .strictObject({
          ArrearsTreatment: z.string().meta({ description: 'Arrears treatment' }).exactOptional(),
          Benefits: z
            .strictObject({
              Benefit: z
                .boolean()
                .meta({ description: 'Describe  one or more benefits if they exist' }),
              BenefitGroup: z
                .array(
                  z
                    .strictObject({
                      BenefitItem: z
                        .strictObject({
                          BenefitDetail: z
                            .array(
                              z
                                .strictObject({
                                  BenefitDescription: z
                                    .string()
                                    .meta({
                                      description: 'A textual explanation of what the benefit is',
                                    })
                                    .exactOptional(),
                                  BenefitID: z
                                    .string()
                                    .meta({
                                      description: 'Unique benefit identifier per organisation',
                                    })
                                    .exactOptional(),
                                  BenefitName: z
                                    .string()
                                    .meta({ description: 'The name of the benefit' })
                                    .exactOptional(),
                                  BenefitType: z
                                    .string()
                                    .meta({
                                      description: 'Type that represents the nature of the benefit',
                                    })
                                    .exactOptional(),
                                  BenefitValue: z
                                    .string()
                                    .meta({
                                      description:
                                        'The value or values permissible for a specific benefit for an individual product representing a product characteristic',
                                    })
                                    .exactOptional(),
                                  Counter: z
                                    .int()
                                    .meta({
                                      description: 'Counter for the criteria (e.g. number of DD)',
                                    })
                                    .exactOptional(),
                                  CriteriaType: z
                                    .array(
                                      z
                                        .enum([
                                          'CashDeposit',
                                          'Deposit',
                                          'DirectDebit',
                                          'InitialDeposit',
                                          'InternetLogon',
                                          'MobileLogon',
                                          'RegularDeposit',
                                        ])
                                        .meta({
                                          description:
                                            'Criteria that is required in order to be eligible for the Benefit',
                                        }),
                                    )
                                    .exactOptional(),
                                  DefaultToAccounts: z
                                    .boolean()
                                    .meta({
                                      description: 'Is the benefit part of the default account',
                                    })
                                    .exactOptional(),
                                  MaximumCriteria: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Maximum amount for the criteria' })
                                    .exactOptional(),
                                  MinimumCriteria: z
                                    .string()
                                    .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                    .meta({ description: 'Minimum amount for the criteria' })
                                    .exactOptional(),
                                  PromotionEndDate: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({
                                      description:
                                        'If the benefit is temporal the end date is when the benefit is no longer applicable',
                                    })
                                    .exactOptional(),
                                  PromotionStartDate: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({
                                      description:
                                        'If the benefit is temporal the start date is when the benefit comes into effect',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Benefit detail' }),
                            )
                            .exactOptional(),
                          DateOfChange: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({
                              description: 'Date of the change if it refers to future terms',
                            })
                            .exactOptional(),
                          LengthPromotionalInDays: z
                            .int()
                            .meta({
                              description:
                                'Describes the length if only a duration is given instead of a date in days',
                            })
                            .exactOptional(),
                          StartPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the start date' })
                            .exactOptional(),
                          StopPromotionOrFutureTerms: z
                            .string()
                            .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .meta({ description: 'Describes the end date' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Benefit Item' }),
                      BenefitSubType: z
                        .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                        .meta({ description: 'Benefit Subtype Code' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Benefit Interest Group' }),
                )
                .exactOptional(),
            })
            .meta({ description: 'Benefit' }),
          Currency: z
            .array(
              z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Active or Historic Currency Code' }),
            )
            .min(1)
            .meta({ description: 'Currency of the Account. Default to GBP at present' }),
          CustomerAccessChannels: z
            .array(
              z
                .enum([
                  'Branch',
                  'MobileBankingApp',
                  'Online',
                  'Phone',
                  'Post',
                  'PostOffice',
                  'Text',
                ])
                .meta({ description: '' }),
            )
            .min(1)
            .meta({ description: 'Ways to interact with the bank' }),
          Eligibility: z
            .strictObject({
              AgeRestricted: z
                .boolean()
                .meta({
                  description: "Indicates a customer's age is part of eligibility criteria",
                }),
              AnnualBusinessTurnover: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Annual Business Turnover' })
                .exactOptional(),
              AnnualBusinessTurnoverCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Annual Business Turnover Currency' })
                .exactOptional(),
              Description: z
                .string()
                .meta({ description: 'One paragraph detailing the eligibility' }),
              EligibilityName: z
                .string()
                .meta({
                  description:
                    'Free text description, denotes non standard eligibilities not included in the code list',
                })
                .exactOptional(),
              EligibilityNotes: z
                .string()
                .meta({
                  description:
                    'Optional additional notes to supplement the eligibility conditions. Only used for very specific conditions',
                })
                .exactOptional(),
              EligibilityType: z
                .enum([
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
                ])
                .meta({ description: 'Eligibility type' })
                .exactOptional(),
              IncomeCondition: z
                .string()
                .meta({
                  description:
                    'Stipulates any particular definition of income that applies to the income eligibility and/or method by which income must paid into the account (eg Salary DD)',
                })
                .exactOptional(),
              IncomeTurnoverRelated: z
                .boolean()
                .meta({ description: 'Indicates if eligibility linked to income' }),
              MarketingEligibility: z
                .array(
                  z
                    .enum(['ExistingCustomers', 'NewCustomersOnly', 'SwitchersOnly', 'StartUp'])
                    .meta({ description: 'Specific eligibility for marketing' }),
                )
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
              MaxNumberOfAccounts: z
                .string()
                .meta({ description: 'Maximum number of the same prodcut the customer may hold' })
                .exactOptional(),
              MaximumAge: z
                .int()
                .meta({ description: 'Maximum age, in years, allowed to hold the account' })
                .exactOptional(),
              MaximumAgeToOpen: z
                .int()
                .meta({ description: 'Maximum age, in years, to open an account' })
                .exactOptional(),
              MaximumOpeningAmount: z
                .boolean()
                .meta({ description: 'A maximum amount to be deposited at opening' })
                .exactOptional(),
              MinIncomeTurnoverPaidIntoAccount: z
                .int()
                .meta({ description: 'Minimum Income Amount required to paid into the account' })
                .exactOptional(),
              MinimumAge: z
                .int()
                .meta({ description: 'Minimum age, in years, required to hold an account' })
                .exactOptional(),
              MinimumDeposit: z
                .boolean()
                .meta({ description: 'A minimum deposit required to hold this account' })
                .exactOptional(),
              MinimumIncomeFrequency: z
                .enum(['AcademicTerm', 'HalfYearly', 'Monthly', 'Quarterly', 'Weekly', 'Yearly'])
                .meta({
                  description:
                    'The frequency that the minimum mentioned before is deposited in the account. Yearly is very important for premium accounts',
                })
                .exactOptional(),
              MinimumIncomeTurnoverAmount: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Minimum income / Turnover required to hold the product' })
                .exactOptional(),
              MinimumIncomeTurnoverCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Minimum income / Turnover Currency' })
                .exactOptional(),
              MinimumOperatingBalance: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Minimum Operating Balance' })
                .exactOptional(),
              MinimumOperatingBalanceCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({ description: 'Minimum Operating Balance currency' })
                .exactOptional(),
              MinimumOperatingBalanceExists: z
                .boolean()
                .meta({ description: 'Is there a Minimum Operating Balance?' })
                .exactOptional(),
              OpeningDepositMaximumAmount: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Maximum Amount to be depositing at opening' })
                .exactOptional(),
              OpeningDepositMaximumCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({
                  description: 'The currency of the Minimum Amount to be depositing at opening',
                })
                .exactOptional(),
              OpeningDepositMinimum: z
                .string()
                .regex(/^-?\d{1,10}\.\d{1,2}$/)
                .meta({ description: 'Minimum Amount to be held on account' })
                .exactOptional(),
              OpeningDepositMinimumCurrency: z
                .string()
                .regex(/[A-Z]{3}/)
                .meta({
                  description: 'The currency of the Minimum Amount to be depositing at opening',
                })
                .exactOptional(),
              OtherFinancialHoldingRequired: z
                .boolean()
                .meta({
                  description:
                    'Indicates that it is necessary to hold another product with the bank in order to be eligible for this product or feature',
                }),
              PreviousBankruptcy: z
                .boolean()
                .meta({
                  description:
                    'Describes if a previous bankruptcy / insolvency disqualfies for this account Details in ELI-280',
                }),
              ResidencyRestricted: z
                .boolean()
                .meta({
                  description:
                    "Indicates a customer's residency forms part of the eligibility criteria",
                }),
              ResidencyRestrictedRegion: z
                .enum([
                  'UK',
                  'EEA',
                  'EU',
                  'EFTA',
                  'GB - ENG',
                  'GB - NIR',
                  'GB - SCT',
                  'GB - WLS',
                  'IRL',
                ])
                .meta({
                  description:
                    'Indicates a customer must be current resident of a geographic area/country',
                })
                .exactOptional(),
              SingleJointIncome: z
                .enum(['Joint', 'SoleIncome', 'SoleOrJoint', 'Turnover'])
                .meta({
                  description:
                    'Minimum Income Source. For certain products a minimum income is required. This can be mandated as to the single income or to a joint income. This field describes this',
                })
                .exactOptional(),
              ThirdSectorOrganisations: z
                .boolean()
                .meta({
                  description:
                    'Is the product available to operate as a Clubs or Societies account?',
                }),
            })
            .meta({ description: 'Eligibility' }),
          FeesAndCharges: z
            .array(
              z
                .strictObject({
                  Fees: z
                    .strictObject({
                      DateOfChange: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Date of the change if it refers to future terms' })
                        .exactOptional(),
                      FeeDetails: z
                        .array(
                          z
                            .strictObject({
                              FeeDetail: z
                                .strictObject({
                                  DateOfChange: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({
                                      description:
                                        'Date of the change if it refers to future terms',
                                    })
                                    .exactOptional(),
                                  FeeSubDetails: z
                                    .strictObject({
                                      FeeAmount: z
                                        .string()
                                        .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                        .meta({ description: 'Fee in GBP' })
                                        .exactOptional(),
                                      FeeFrequency: z
                                        .enum([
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
                                        ])
                                        .meta({ description: 'Triggering frequency of the fee' }),
                                      FeeHigherTier: z
                                        .int()
                                        .meta({
                                          description:
                                            'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                                        })
                                        .exactOptional(),
                                      FeeLowerTier: z
                                        .int()
                                        .meta({
                                          description:
                                            'Lower occurrence / range boundary e.g. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                                        })
                                        .exactOptional(),
                                      FeeMax: z
                                        .string()
                                        .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                        .meta({ description: 'Fee in GBP' })
                                        .exactOptional(),
                                      FeeMin: z
                                        .string()
                                        .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                        .meta({ description: 'Fee in GBP' })
                                        .exactOptional(),
                                      FeeRate: z
                                        .string()
                                        .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                        .meta({ description: '% Rate' })
                                        .exactOptional(),
                                      FeesAndChargesNotes: z
                                        .string()
                                        .meta({
                                          description:
                                            'Supplementary information for fees and charges',
                                        })
                                        .exactOptional(),
                                      Negotiable: z
                                        .boolean()
                                        .meta({
                                          description:
                                            'Indicates that this Fee Rate or Fee Amount is negotiable based on risk or other factor',
                                        }),
                                      RepresentativeRate: z
                                        .string()
                                        .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                        .meta({ description: 'Representative Rate' })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'Fee Sub Details' }),
                                  FeeType: z
                                    .enum([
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
                                    ])
                                    .meta({ description: 'A description of the Fee type' }),
                                  LengthPromotionalInDays: z
                                    .int()
                                    .meta({
                                      description:
                                        'Describes the length if only a duration is given instead of a date',
                                    })
                                    .exactOptional(),
                                  Other: z
                                    .string()
                                    .meta({ description: 'Describe other fee type' })
                                    .exactOptional(),
                                  StartPromotionOrFutureTerms: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({ description: 'Describes the start date' })
                                    .exactOptional(),
                                  StopPromotionOrFutureTerms: z
                                    .string()
                                    .regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .meta({ description: 'Describes the end date' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Fee Detail' }),
                              FeeSubType: z
                                .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                                .meta({ description: 'Fee Sub Type code' }),
                            })
                            .meta({ description: 'Fee Details' }),
                        )
                        .min(1),
                      FeeHigherTier: z
                        .int()
                        .meta({
                          description:
                            'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                        })
                        .exactOptional(),
                      FeeLowerTier: z
                        .int()
                        .meta({
                          description:
                            'Lower occurrence / range boundary e.g.. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                        })
                        .exactOptional(),
                      LengthPromotionalInDays: z
                        .int()
                        .meta({
                          description:
                            'Describes the length if only a duration is given instead of a date',
                        })
                        .exactOptional(),
                      StartPromotionOrFutureTerms: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Describes the start date' })
                        .exactOptional(),
                      StopPromotionOrFutureTerms: z
                        .string()
                        .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                        .meta({ description: 'Describes the end date' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Fees' }),
                  ProductState: z
                    .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                    .meta({
                      description:
                        'Describes if the offering is promotional or a description of a future state.',
                    }),
                })
                .meta({ description: 'Fees And Charges' }),
            )
            .min(1),
          LoanItem: z.array(
            z
              .strictObject({
                CCARegulatedEntity: z.boolean(),
                DateOfChange: z
                  .string()
                  .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                  .meta({ description: 'Date of the change if it refers to future terms' })
                  .exactOptional(),
                IsALowInterestRepaymentStartPossible: z.boolean(),
                IsThisAnInterestOnlyLoan: z.boolean(),
                LengthPromotionalInDays: z
                  .int()
                  .meta({
                    description:
                      'Describes the length if only a duration is given instead of a date in days',
                  })
                  .exactOptional(),
                LoanPricing: z
                  .array(
                    z
                      .strictObject({
                        IndicativeRate: z.string(),
                        LoanLengthIncrement: z
                          .enum(['1 year', '2 years', '3 years', '4 years', '5 years'])
                          .meta({ description: 'Loan Length Increments' }),
                        LoanLengthIncrementLower: z.int(),
                        LoanLengthIncrementUpper: z.int(),
                        LoanSizeBandLower: z
                          .string()
                          .regex(/^-?\d{1,10}\.\d{1,2}$/)
                          .meta({ description: 'Monetary amount without currency' }),
                        LoanSizeBandUpper: z
                          .string()
                          .regex(/^-?\d{1,10}\.\d{1,2}$/)
                          .meta({ description: 'Monetary amount without currency' }),
                        Negotiable: z.boolean(),
                        RateComparisonType: z
                          .enum(['APR', 'AER', 'Gross', 'Net', 'RepApr'])
                          .meta({ description: 'Rate Comparison Type' })
                          .exactOptional(),
                        RepaymentFrequency: z
                          .array(
                            z
                              .enum([
                                'Daily',
                                'Flexible',
                                'Fortnightly',
                                'HalfYearly',
                                'Monthly',
                                'Quarterly',
                                'Weekly',
                                'Yearly',
                              ])
                              .meta({ description: 'Repayment Frequency Code' }),
                          )
                          .min(1)
                          .refine((val) => new Set(val).size === val.length),
                        SizeIncrement: z
                          .enum([
                            '£5000',
                            '£10000',
                            '£15000',
                            '£20000',
                            '£25000',
                            'Other',
                            'TierMaximum',
                            'TierMinimum',
                          ])
                          .meta({
                            description:
                              'Identifier for tier only where it has been supplied under Part 8 (article 32 or the CMA order), value reflects upper tier value',
                          }),
                      })
                      .meta({ description: 'Loan Pricing' }),
                  )
                  .exactOptional(),
                ProductState: z
                  .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                  .meta({
                    description:
                      'Describes if the offering is promotional or a description of a future state.',
                  }),
                StartPromotionOrFutureTerms: z
                  .string()
                  .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                  .meta({ description: 'Describes the start date' })
                  .exactOptional(),
                StopPromotionOrFutureTerms: z
                  .string()
                  .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                  .meta({ description: 'Describes the end date' })
                  .exactOptional(),
                WillTheLoanBePaidInTrancheDrawdowns: z.boolean(),
              })
              .meta({ description: 'Loan Item' }),
          ),
          MaximumLoanAmount: z
            .string()
            .regex(/^-?\d{1,10}\.\d{1,2}$/)
            .meta({ description: 'Maximum loan amount' }),
          MaximumLoanTerm: z.int().meta({ description: 'Maximum loan term (Days)' }),
          MinimumLoanAmount: z
            .string()
            .regex(/^-?\d{1,10}\.\d{1,2}$/)
            .meta({ description: 'Minimum loan amount' }),
          MinimumLoanTerm: z.int().meta({ description: 'Minimum term (Days)' }),
          Organisation: z
            .strictObject({
              Brand: z
                .strictObject({
                  TrademarkID: z
                    .string()
                    .min(1)
                    .max(35)
                    .meta({
                      description:
                        'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                    }),
                  TrademarkIPOCode: z
                    .enum(['UK', 'EU'])
                    .meta({
                      description:
                        'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                    }),
                })
                .meta({ description: 'Brand' }),
              ParentOrganisation: z
                .strictObject({
                  BIC: z
                    .string()
                    .regex(/[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/)
                    .meta({ description: 'The BIC from the organisation' })
                    .exactOptional(),
                  LEI: z
                    .string()
                    .regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
                    .meta({ description: 'The LEI ID of the organisation' })
                    .exactOptional(),
                  OrganisationName: z
                    .strictObject({
                      LegalName: z
                        .string()
                        .min(1)
                        .max(35)
                        .meta({ description: 'Legal Name of the organisation' }),
                    })
                    .meta({ description: 'Organisation Name' }),
                })
                .meta({ description: 'Parent organisation' }),
            })
            .meta({ description: 'Organisation' }),
          PaymentHoliday: z
            .boolean()
            .meta({ description: 'Indicates whether a repayment holiday is allowed' }),
          ProductDescription: z
            .string()
            .meta({
              description: 'Description of the product provided by the parent Organisation',
            }),
          ProductIdentifier: z
            .string()
            .meta({
              description:
                'Identifier within the parent organisation for the product. Must be unique in the organisation',
            }),
          ProductName: z
            .string()
            .meta({
              description:
                'The short product or marketing name assigned by the parent organisation',
            }),
          ProductSegment: z
            .array(
              z
                .enum([
                  'AgricultureSector',
                  'AllSegmentsCorporate',
                  'Corporate',
                  'FixedGroup',
                  'FlexibleBusinessLoan',
                  'GovernmentScheme',
                  'NewCustomersOnly',
                  'SmallLoan',
                  'SpecialisedSector',
                  'SwitchersOnly',
                ])
                .meta({
                  description:
                    'Marketing or industry segment that the product is applicable for. Gives the sector or segment that the Loan is designed for',
                }),
            )
            .min(1),
          ProductTypeName: z
            .enum(['FlexibleBusinessLoan', 'SmallBusinessLoan', 'SmeUnsecuredLoan'])
            .meta({ description: 'Descriptive code for the product category' }),
          ProductURL: z.array(z.url()).min(1),
          TsandCs: z
            .array(z.string())
            .min(1)
            .meta({
              description: 'URL provided by the parent organisation which redirects to the T&Cs',
            }),
        })
        .meta({ description: 'SME Loan' }),
    ),
    meta: z.strictObject({
      Agreement: z.literal(
        'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
      ),
      LastUpdated: z.iso.datetime({ offset: true }),
      License: z
        .literal('https://www.openbanking.org.uk/open-licence')
        .meta({ description: 'Open Banking License' }),
      TermsOfUse: z
        .literal('https://www.openbanking.org.uk/terms')
        .meta({ description: 'Open Banking Terms of Use' }),
      TotalResults: z.int(),
    }),
  }),
})

export const headUnsecuredSmeLoansHandler = defineHandler({
  header: z.object({
    'if-modified-since': z.string().exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
})
