import { Schema, SchemaTransformation } from 'effect'

export const CloseoutDocumentSchema = Schema.String.annotate({
  description:
    'Represents a file hyperlink or external hyperlink to a project closeout final report artifact.',
}).annotate({ identifier: 'closeoutDocument' })

export type CloseoutDocument = Schema.Schema.Type<typeof CloseoutDocumentSchema>

export const CoInvestigatorSchema = Schema.String.annotate({
  description: 'The name of an investigator who is a scientist or engineer for an project.',
}).annotate({ identifier: 'coInvestigator' })

export type CoInvestigator = Schema.Schema.Type<typeof CoInvestigatorSchema>

export const DestinationSchema = Schema.String.annotate({
  description:
    'Represents a destination towards which the technology on this project helps advance the Agency goals.',
}).annotate({ identifier: 'destination' })

export type Destination = Schema.Schema.Type<typeof DestinationSchema>

export const FileSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unique identifier for the file.' }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({ description: 'The size of the file in bytes.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The TechPort URL at which the file is accessible for download.',
    }),
  ),
})
  .annotate({ description: 'Represents a file associated with a library item.' })
  .annotate({ identifier: 'file' })

export type File = Schema.Schema.Type<typeof FileSchema>

export const LibraryItemSchema = Schema.Struct({
  completionDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date the library item was completed.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the library item.' }),
  ),
  externalUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'External URL for the library item.' }),
  ),
  files: Schema.optionalKey(
    Schema.Array(FileSchema).annotate({
      description: 'List of files associated with the library item.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unique identifier for the library item.' }),
  ),
  publishedBy: Schema.optionalKey(
    Schema.String.annotate({ description: 'Publisher of the library item.' }),
  ),
  publishedDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date the library item was published.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the library item' })),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the type of library item, e.g. Image' }),
  ),
})
  .annotate({ description: 'Represents a specific library item that is part of this project.' })
  .annotate({ identifier: 'libraryItem' })

export type LibraryItem = Schema.Schema.Type<typeof LibraryItemSchema>

export const OrganizationSchema = Schema.Struct({
  acronym: Schema.optionalKey(
    Schema.String.annotate({ description: 'The acronym of the organization.' }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city in which the organization is located.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the organization.' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The state in which the organization is located.' }),
  ),
})
  .annotate({ description: 'A NASA center/facility associated with an project.' })
  .annotate({ identifier: 'organization' })

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const PrincipalInvestigatorSchema = Schema.String.annotate({
  description:
    'The name of the Principal Investigator who is a lead scientist or engineer for an project.',
}).annotate({ identifier: 'principalInvestigator' })

export type PrincipalInvestigator = Schema.Schema.Type<typeof PrincipalInvestigatorSchema>

export const ProgramDirectorSchema = Schema.String.annotate({
  description: 'The name of a Program Director responsible for management of an project.',
}).annotate({ identifier: 'programDirector' })

export type ProgramDirector = Schema.Schema.Type<typeof ProgramDirectorSchema>

export const ProgramManagerSchema = Schema.String.annotate({
  description: 'The name of a Program Manager responsible for management of an project.',
}).annotate({ identifier: 'programManager' })

export type ProgramManager = Schema.Schema.Type<typeof ProgramManagerSchema>

export const TechnologyAreaSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The code identifier for the Technology Area.' }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unique identifier for the Technology Area.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Technology Area.' }),
  ),
})
  .annotate({
    description:
      'The Technology Area for a given technology that corresponds to the NASA Technology Roadmap.',
  })
  .annotate({ identifier: 'technologyArea' })

export type TechnologyArea = Schema.Schema.Type<typeof TechnologyAreaSchema>

export const ProjectManagerSchema = Schema.String.annotate({
  description: 'The name of a Project Manager responsible for management of an project.',
}).annotate({ identifier: 'projectManager' })

export type ProjectManager = Schema.Schema.Type<typeof ProjectManagerSchema>

export const WorkLocationSchema = Schema.String.annotate({
  description: 'A state/territory where work on this project is performed.',
}).annotate({ identifier: 'workLocation' })

export type WorkLocation = Schema.Schema.Type<typeof WorkLocationSchema>

export const ProjectSchema = Schema.Struct({
  acronym: Schema.optionalKey(
    Schema.String.annotate({ description: 'Abbreviated name of the project.' }),
  ),
  additionalTas: Schema.optionalKey(
    Schema.Array(TechnologyAreaSchema).annotate({
      description:
        'List of additional and cross-cutting technology areas associated with the project.',
    }),
  ),
  benefits: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Describes the benefits offered to NASA funded and planned missions, unfunded or planned missions, commercial space industry, and to the nation.',
    }),
  ),
  closeoutDocuments: Schema.optionalKey(
    Schema.Array(CloseoutDocumentSchema).annotate({
      description:
        'List of document files or links to the project final report closeout documentation.',
    }),
  ),
  closeoutSummary: Schema.optionalKey(
    Schema.String.annotate({ description: 'The project closeout summary excerpt.' }),
  ),
  coFundingPartners: Schema.optionalKey(
    Schema.Array(OrganizationSchema).annotate({
      description:
        'Other government agencies, NASA Mission Directoratres, universities, or commercial entities performing contributing resources to this project.',
    }),
  ),
  coInvestigators: Schema.optionalKey(
    Schema.Array(CoInvestigatorSchema).annotate({
      description:
        'Names of the additional investigators who are scientists or engineers for this project.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed description of the project.' }),
  ),
  destinations: Schema.optionalKey(
    Schema.Array(DestinationSchema).annotate({
      description: 'List of the NASA destinations the technology on this project helps achieve.',
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The month and year the project is expected to complete its work.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unique identifier for the project.' }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'ISO 8601 full-date in the format YYYY-MM-DD describing the last time this project was updated.',
    }),
  ),
  leadOrganization: Schema.optionalKey(OrganizationSchema),
  libraryItems: Schema.optionalKey(
    Schema.Array(LibraryItemSchema).annotate({
      description: 'List of library items in the project library.',
    }),
  ),
  primaryTas: Schema.optionalKey(
    Schema.Array(TechnologyAreaSchema).annotate({
      description:
        'List of primary technolgy areas (from the NASA Technology Roadmap) associated with the project.',
    }),
  ),
  principalInvestigators: Schema.optionalKey(
    Schema.Array(PrincipalInvestigatorSchema).annotate({
      description:
        'Names of the Principal Investigators who are the lead scientists or engineers for this project.',
    }),
  ),
  programDirectors: Schema.optionalKey(
    Schema.Array(ProgramDirectorSchema).annotate({
      description: 'Names of the Program Directors responsible for the management of this project.',
    }),
  ),
  programManagers: Schema.optionalKey(
    Schema.Array(ProgramManagerSchema).annotate({
      description: 'Names of the Program Managers responsible for the management of this project.',
    }),
  ),
  projectManagers: Schema.optionalKey(
    Schema.Array(ProjectManagerSchema).annotate({
      description: 'Names of the Project Managers responsible for the management of this project.',
    }),
  ),
  responsibleMissionDirectorateOrOffice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The NASA Mission Directorate or Office that is the primary funding source for this project.',
    }),
  ),
  responsibleProgram: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The NASA program that is the primary funding source for this project.',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The month and year the project was authorized to proceed.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates whether the project is currently active, completed, or canceled.',
    }),
  ),
  supportedMissionType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The supported mission type (Projected Mission, Planned Mission, or Pull).',
    }),
  ),
  supportingOrganizations: Schema.optionalKey(
    Schema.Array(OrganizationSchema).annotate({
      description:
        'The supporting organizations for this project that are conducting work on the project.',
    }),
  ),
  technologyMaturityCurrent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The current technology maturity (technology readiness level) of the project.',
    }),
  ),
  technologyMaturityEnd: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The estimated technology maturity (technology readiness level) of the project at its end.',
    }),
  ),
  technologyMaturityStart: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The technology maturity (technology readiness level) of the project at its beginning.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the project.' })),
  website: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL for the associated website.' }),
  ),
  workLocations: Schema.optionalKey(
    Schema.Array(WorkLocationSchema).annotate({
      description: 'States and territories with people performing work on this project.',
    }),
  ),
})
  .annotate({
    description:
      'Top-level TechPort object representing a NASA technology project and its associated data.',
  })
  .annotate({ identifier: 'project' })

export type Project = Schema.Schema.Type<typeof ProjectSchema>
