import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CloseoutDocumentSchema = v.pipe(
  v.string(),
  v.description(
    'Represents a file hyperlink or external hyperlink to a project closeout final report artifact.',
  ),
)

export type CloseoutDocument = v.InferOutput<typeof CloseoutDocumentSchema>

export const CoInvestigatorSchema = v.pipe(
  v.string(),
  v.description('The name of an investigator who is a scientist or engineer for an project.'),
)

export type CoInvestigator = v.InferOutput<typeof CoInvestigatorSchema>

export const DestinationSchema = v.pipe(
  v.string(),
  v.description(
    'Represents a destination towards which the technology on this project helps advance the Agency goals.',
  ),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const FileSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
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
        v.description('Unique identifier for the file.'),
      ),
      size: v.pipe(v.string(), v.description('The size of the file in bytes.')),
      url: v.pipe(
        v.string(),
        v.description('The TechPort URL at which the file is accessible for download.'),
      ),
    }),
  ),
  v.description('Represents a file associated with a library item.'),
)

export type File = v.InferOutput<typeof FileSchema>

export const LibraryItemSchema = v.pipe(
  v.partial(
    v.object({
      completionDate: v.pipe(v.string(), v.description('Date the library item was completed.')),
      description: v.pipe(v.string(), v.description('Description of the library item.')),
      externalUrl: v.pipe(v.string(), v.description('External URL for the library item.')),
      files: v.pipe(
        v.array(FileSchema),
        v.description('List of files associated with the library item.'),
      ),
      id: v.pipe(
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
        v.description('Unique identifier for the library item.'),
      ),
      publishedBy: v.pipe(v.string(), v.description('Publisher of the library item.')),
      publishedDate: v.pipe(v.string(), v.description('Date the library item was published.')),
      title: v.pipe(v.string(), v.description('Title of the library item')),
      type: v.pipe(v.string(), v.description('Identifies the type of library item, e.g. Image')),
    }),
  ),
  v.description('Represents a specific library item that is part of this project.'),
)

export type LibraryItem = v.InferOutput<typeof LibraryItemSchema>

export const OrganizationSchema = v.pipe(
  v.partial(
    v.object({
      acronym: v.pipe(v.string(), v.description('The acronym of the organization.')),
      city: v.pipe(v.string(), v.description('The city in which the organization is located.')),
      name: v.pipe(v.string(), v.description('The name of the organization.')),
      state: v.pipe(v.string(), v.description('The state in which the organization is located.')),
    }),
  ),
  v.description('A NASA center/facility associated with an project.'),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const PrincipalInvestigatorSchema = v.pipe(
  v.string(),
  v.description(
    'The name of the Principal Investigator who is a lead scientist or engineer for an project.',
  ),
)

export type PrincipalInvestigator = v.InferOutput<typeof PrincipalInvestigatorSchema>

export const ProgramDirectorSchema = v.pipe(
  v.string(),
  v.description('The name of a Program Director responsible for management of an project.'),
)

export type ProgramDirector = v.InferOutput<typeof ProgramDirectorSchema>

export const ProgramManagerSchema = v.pipe(
  v.string(),
  v.description('The name of a Program Manager responsible for management of an project.'),
)

export type ProgramManager = v.InferOutput<typeof ProgramManagerSchema>

export const TechnologyAreaSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('The code identifier for the Technology Area.')),
      id: v.pipe(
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
        v.description('Unique identifier for the Technology Area.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the Technology Area.')),
    }),
  ),
  v.description(
    'The Technology Area for a given technology that corresponds to the NASA Technology Roadmap.',
  ),
)

export type TechnologyArea = v.InferOutput<typeof TechnologyAreaSchema>

export const ProjectManagerSchema = v.pipe(
  v.string(),
  v.description('The name of a Project Manager responsible for management of an project.'),
)

export type ProjectManager = v.InferOutput<typeof ProjectManagerSchema>

export const WorkLocationSchema = v.pipe(
  v.string(),
  v.description('A state/territory where work on this project is performed.'),
)

export type WorkLocation = v.InferOutput<typeof WorkLocationSchema>

export const ProjectSchema = v.pipe(
  v.partial(
    v.object({
      acronym: v.pipe(v.string(), v.description('Abbreviated name of the project.')),
      additionalTas: v.pipe(
        v.array(TechnologyAreaSchema),
        v.description(
          'List of additional and cross-cutting technology areas associated with the project.',
        ),
      ),
      benefits: v.pipe(
        v.string(),
        v.description(
          'Describes the benefits offered to NASA funded and planned missions, unfunded or planned missions, commercial space industry, and to the nation.',
        ),
      ),
      closeoutDocuments: v.pipe(
        v.array(CloseoutDocumentSchema),
        v.description(
          'List of document files or links to the project final report closeout documentation.',
        ),
      ),
      closeoutSummary: v.pipe(v.string(), v.description('The project closeout summary excerpt.')),
      coFundingPartners: v.pipe(
        v.array(OrganizationSchema),
        v.description(
          'Other government agencies, NASA Mission Directoratres, universities, or commercial entities performing contributing resources to this project.',
        ),
      ),
      coInvestigators: v.pipe(
        v.array(CoInvestigatorSchema),
        v.description(
          'Names of the additional investigators who are scientists or engineers for this project.',
        ),
      ),
      description: v.pipe(v.string(), v.description('A detailed description of the project.')),
      destinations: v.pipe(
        v.array(DestinationSchema),
        v.description(
          'List of the NASA destinations the technology on this project helps achieve.',
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.description('The month and year the project is expected to complete its work.'),
      ),
      id: v.pipe(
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
        v.description('Unique identifier for the project.'),
      ),
      lastUpdated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'ISO 8601 full-date in the format YYYY-MM-DD describing the last time this project was updated.',
        ),
      ),
      leadOrganization: OrganizationSchema,
      libraryItems: v.pipe(
        v.array(LibraryItemSchema),
        v.description('List of library items in the project library.'),
      ),
      primaryTas: v.pipe(
        v.array(TechnologyAreaSchema),
        v.description(
          'List of primary technolgy areas (from the NASA Technology Roadmap) associated with the project.',
        ),
      ),
      principalInvestigators: v.pipe(
        v.array(PrincipalInvestigatorSchema),
        v.description(
          'Names of the Principal Investigators who are the lead scientists or engineers for this project.',
        ),
      ),
      programDirectors: v.pipe(
        v.array(ProgramDirectorSchema),
        v.description(
          'Names of the Program Directors responsible for the management of this project.',
        ),
      ),
      programManagers: v.pipe(
        v.array(ProgramManagerSchema),
        v.description(
          'Names of the Program Managers responsible for the management of this project.',
        ),
      ),
      projectManagers: v.pipe(
        v.array(ProjectManagerSchema),
        v.description(
          'Names of the Project Managers responsible for the management of this project.',
        ),
      ),
      responsibleMissionDirectorateOrOffice: v.pipe(
        v.string(),
        v.description(
          'The NASA Mission Directorate or Office that is the primary funding source for this project.',
        ),
      ),
      responsibleProgram: v.pipe(
        v.string(),
        v.description('The NASA program that is the primary funding source for this project.'),
      ),
      startDate: v.pipe(
        v.string(),
        v.description('The month and year the project was authorized to proceed.'),
      ),
      status: v.pipe(
        v.string(),
        v.description('Indicates whether the project is currently active, completed, or canceled.'),
      ),
      supportedMissionType: v.pipe(
        v.string(),
        v.description('The supported mission type (Projected Mission, Planned Mission, or Pull).'),
      ),
      supportingOrganizations: v.pipe(
        v.array(OrganizationSchema),
        v.description(
          'The supporting organizations for this project that are conducting work on the project.',
        ),
      ),
      technologyMaturityCurrent: v.pipe(
        v.string(),
        v.description(
          'The current technology maturity (technology readiness level) of the project.',
        ),
      ),
      technologyMaturityEnd: v.pipe(
        v.string(),
        v.description(
          'The estimated technology maturity (technology readiness level) of the project at its end.',
        ),
      ),
      technologyMaturityStart: v.pipe(
        v.string(),
        v.description(
          'The technology maturity (technology readiness level) of the project at its beginning.',
        ),
      ),
      title: v.pipe(v.string(), v.description('Title of the project.')),
      website: v.pipe(v.string(), v.description('The URL for the associated website.')),
      workLocations: v.pipe(
        v.array(WorkLocationSchema),
        v.description('States and territories with people performing work on this project.'),
      ),
    }),
  ),
  v.description(
    'Top-level TechPort object representing a NASA technology project and its associated data.',
  ),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const getApiHandler = defineHandler({})

export const getApiProjectsIdFormatHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    '.format': v.string(),
  }),
  query: v.object({ format: v.optional(v.picklist(['json', 'xml']), 'xml') }),
  response: ProjectSchema,
})

export const getApiProjectsFormatHandler = defineHandler({
  param: v.object({ '.format': v.string() }),
  query: v.object({
    updatedSince: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    format: v.optional(v.picklist(['json', 'xml']), 'json'),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      lastUpdated: v.string(),
    }),
  ),
})
