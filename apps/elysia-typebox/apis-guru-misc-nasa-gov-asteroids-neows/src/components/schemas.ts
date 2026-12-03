import { t } from 'elysia'

export const CloseoutDocumentSchema = t.String({
  description:
    'Represents a file hyperlink or external hyperlink to a project closeout final report artifact.',
})

export const CoInvestigatorSchema = t.String({
  description: 'The name of an investigator who is a scientist or engineer for an project.',
})

export const DestinationSchema = t.String({
  description:
    'Represents a destination towards which the technology on this project helps advance the Agency goals.',
})

export const FileSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier for the file.',
      }),
    ),
    size: t.Optional(t.String({ description: 'The size of the file in bytes.' })),
    url: t.Optional(
      t.String({ description: 'The TechPort URL at which the file is accessible for download.' }),
    ),
  },
  { description: 'Represents a file associated with a library item.' },
)

export const LibraryItemSchema = t.Object(
  {
    completionDate: t.Optional(t.String({ description: 'Date the library item was completed.' })),
    description: t.Optional(t.String({ description: 'Description of the library item.' })),
    externalUrl: t.Optional(t.String({ description: 'External URL for the library item.' })),
    files: t.Optional(
      t.Array(FileSchema, { description: 'List of files associated with the library item.' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier for the library item.',
      }),
    ),
    publishedBy: t.Optional(t.String({ description: 'Publisher of the library item.' })),
    publishedDate: t.Optional(t.String({ description: 'Date the library item was published.' })),
    title: t.Optional(t.String({ description: 'Title of the library item' })),
    type: t.Optional(t.String({ description: 'Identifies the type of library item, e.g. Image' })),
  },
  { description: 'Represents a specific library item that is part of this project.' },
)

export const OrganizationSchema = t.Object(
  {
    acronym: t.Optional(t.String({ description: 'The acronym of the organization.' })),
    city: t.Optional(t.String({ description: 'The city in which the organization is located.' })),
    name: t.Optional(t.String({ description: 'The name of the organization.' })),
    state: t.Optional(t.String({ description: 'The state in which the organization is located.' })),
  },
  { description: 'A NASA center/facility associated with an project.' },
)

export const PrincipalInvestigatorSchema = t.String({
  description:
    'The name of the Principal Investigator who is a lead scientist or engineer for an project.',
})

export const ProgramDirectorSchema = t.String({
  description: 'The name of a Program Director responsible for management of an project.',
})

export const ProgramManagerSchema = t.String({
  description: 'The name of a Program Manager responsible for management of an project.',
})

export const TechnologyAreaSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'The code identifier for the Technology Area.' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier for the Technology Area.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the Technology Area.' })),
  },
  {
    description:
      'The Technology Area for a given technology that corresponds to the NASA Technology Roadmap.',
  },
)

export const ProjectManagerSchema = t.String({
  description: 'The name of a Project Manager responsible for management of an project.',
})

export const WorkLocationSchema = t.String({
  description: 'A state/territory where work on this project is performed.',
})

export const ProjectSchema = t.Object(
  {
    acronym: t.Optional(t.String({ description: 'Abbreviated name of the project.' })),
    additionalTas: t.Optional(
      t.Array(TechnologyAreaSchema, {
        description:
          'List of additional and cross-cutting technology areas associated with the project.',
      }),
    ),
    benefits: t.Optional(
      t.String({
        description:
          'Describes the benefits offered to NASA funded and planned missions, unfunded or planned missions, commercial space industry, and to the nation.',
      }),
    ),
    closeoutDocuments: t.Optional(
      t.Array(CloseoutDocumentSchema, {
        description:
          'List of document files or links to the project final report closeout documentation.',
      }),
    ),
    closeoutSummary: t.Optional(t.String({ description: 'The project closeout summary excerpt.' })),
    coFundingPartners: t.Optional(
      t.Array(OrganizationSchema, {
        description:
          'Other government agencies, NASA Mission Directoratres, universities, or commercial entities performing contributing resources to this project.',
      }),
    ),
    coInvestigators: t.Optional(
      t.Array(CoInvestigatorSchema, {
        description:
          'Names of the additional investigators who are scientists or engineers for this project.',
      }),
    ),
    description: t.Optional(t.String({ description: 'A detailed description of the project.' })),
    destinations: t.Optional(
      t.Array(DestinationSchema, {
        description: 'List of the NASA destinations the technology on this project helps achieve.',
      }),
    ),
    endDate: t.Optional(
      t.String({ description: 'The month and year the project is expected to complete its work.' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier for the project.',
      }),
    ),
    lastUpdated: t.Optional(
      t.Date({
        description:
          'ISO 8601 full-date in the format YYYY-MM-DD describing the last time this project was updated.',
      }),
    ),
    leadOrganization: t.Optional(OrganizationSchema),
    libraryItems: t.Optional(
      t.Array(LibraryItemSchema, { description: 'List of library items in the project library.' }),
    ),
    primaryTas: t.Optional(
      t.Array(TechnologyAreaSchema, {
        description:
          'List of primary technolgy areas (from the NASA Technology Roadmap) associated with the project.',
      }),
    ),
    principalInvestigators: t.Optional(
      t.Array(PrincipalInvestigatorSchema, {
        description:
          'Names of the Principal Investigators who are the lead scientists or engineers for this project.',
      }),
    ),
    programDirectors: t.Optional(
      t.Array(ProgramDirectorSchema, {
        description:
          'Names of the Program Directors responsible for the management of this project.',
      }),
    ),
    programManagers: t.Optional(
      t.Array(ProgramManagerSchema, {
        description:
          'Names of the Program Managers responsible for the management of this project.',
      }),
    ),
    projectManagers: t.Optional(
      t.Array(ProjectManagerSchema, {
        description:
          'Names of the Project Managers responsible for the management of this project.',
      }),
    ),
    responsibleMissionDirectorateOrOffice: t.Optional(
      t.String({
        description:
          'The NASA Mission Directorate or Office that is the primary funding source for this project.',
      }),
    ),
    responsibleProgram: t.Optional(
      t.String({
        description: 'The NASA program that is the primary funding source for this project.',
      }),
    ),
    startDate: t.Optional(
      t.String({ description: 'The month and year the project was authorized to proceed.' }),
    ),
    status: t.Optional(
      t.String({
        description: 'Indicates whether the project is currently active, completed, or canceled.',
      }),
    ),
    supportedMissionType: t.Optional(
      t.String({
        description: 'The supported mission type (Projected Mission, Planned Mission, or Pull).',
      }),
    ),
    supportingOrganizations: t.Optional(
      t.Array(OrganizationSchema, {
        description:
          'The supporting organizations for this project that are conducting work on the project.',
      }),
    ),
    technologyMaturityCurrent: t.Optional(
      t.String({
        description: 'The current technology maturity (technology readiness level) of the project.',
      }),
    ),
    technologyMaturityEnd: t.Optional(
      t.String({
        description:
          'The estimated technology maturity (technology readiness level) of the project at its end.',
      }),
    ),
    technologyMaturityStart: t.Optional(
      t.String({
        description:
          'The technology maturity (technology readiness level) of the project at its beginning.',
      }),
    ),
    title: t.Optional(t.String({ description: 'Title of the project.' })),
    website: t.Optional(t.String({ description: 'The URL for the associated website.' })),
    workLocations: t.Optional(
      t.Array(WorkLocationSchema, {
        description: 'States and territories with people performing work on this project.',
      }),
    ),
  },
  {
    description:
      'Top-level TechPort object representing a NASA technology project and its associated data.',
  },
)
