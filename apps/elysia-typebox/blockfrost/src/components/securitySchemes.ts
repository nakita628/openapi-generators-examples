export const ProjectIdSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'project_id',
  description:
    'There are multiple token types available based on network you choose\nwhen creating a Blockfrost a project, for a list of token types\nsee available networks.\n',
} as const
