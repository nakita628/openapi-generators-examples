import { Elysia, t } from 'elysia'
import {
  ClassificationTemplateSchema,
  ClientErrorSchema,
  MetadataTaxonomyAncestorSchema,
  MetadataTaxonomyNodeSchema,
  MetadataTaxonomyNodesSchema,
  MetadataTemplateSchema,
  MetadataTemplatesSchema,
} from '../../components/schemas'
import { MetadataTemplatesModel } from './model'

export const metadataTemplates = new Elysia()
  .model({
    ClassificationTemplate: ClassificationTemplateSchema,
    ClientError: ClientErrorSchema,
    MetadataTaxonomyAncestor: MetadataTaxonomyAncestorSchema,
    MetadataTaxonomyNode: MetadataTaxonomyNodeSchema,
    MetadataTaxonomyNodes: MetadataTaxonomyNodesSchema,
    MetadataTemplate: MetadataTemplateSchema,
    MetadataTemplates: MetadataTemplatesSchema,
  })
  .get('/metadata_templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetadataTemplatesModel.get_metadata_templatesQuery,
    response: { 200: 'MetadataTemplates', 400: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Metadata templates'],
      summary: 'Find metadata template by instance ID',
      description:
        'Finds a metadata template by searching for the ID of an instance of the\ntemplate.',
      operationId: 'get_metadata_templates',
    },
  })
  .get('/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ClassificationTemplate',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Classifications'],
      summary: 'List all classifications',
      description:
        'Retrieves the classification metadata template and lists all the\nclassifications available to this enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
      operationId: 'get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema',
    },
  })
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#add',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: MetadataTemplatesModel.putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddBody,
      response: {
        200: 'ClassificationTemplate',
        400: 'ClientError',
        404: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Classifications'],
        summary: 'Add classification',
        description:
          'Adds one or more new classifications to the list of classifications\navailable to the enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
        operationId:
          'put_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema#add',
      },
    },
  )
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#update',
    () => { throw new Error('Not implemented') },
    {
      response: {
        200: 'ClassificationTemplate',
        400: 'ClientError',
        404: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Classifications'],
        summary: 'Update classification',
        description:
          'Updates the labels and descriptions of one or more classifications\navailable to the enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
        operationId:
          'put_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema#update',
      },
    },
  )
  .get('/metadata_templates/:template_id/:template_key/schema', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetadataTemplatesModel.get_metadata_templates_id_id_schemaParams,
    response: {
      200: 'MetadataTemplate',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata templates'],
      summary: 'Get metadata template by name',
      description:
        'Retrieves a metadata template by its `scope` and `templateKey` values.\n\nTo find the `scope` and `templateKey` for a template, list all templates for\nan enterprise or globally, or list all templates applied to a file or folder.',
      operationId: 'get_metadata_templates_id_id_schema',
    },
  })
  .put('/metadata_templates/:template_id/:template_key/schema', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetadataTemplatesModel.put_metadata_templates_id_id_schemaParams,
    response: {
      200: 'MetadataTemplate',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata templates'],
      summary: 'Update metadata template',
      description:
        'Updates a metadata template.\n\nThe metadata template can only be updated if the template\nalready exists.\n\nThe update is applied atomically. If any errors occur during the\napplication of the operations, the metadata template will not be changed.',
      operationId: 'put_metadata_templates_id_id_schema',
    },
  })
  .delete('/metadata_templates/:template_id/:template_key/schema', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetadataTemplatesModel.delete_metadata_templates_id_id_schemaParams,
    response: { 204: t.Void(), 400: 'ClientError', 403: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Metadata templates'],
      summary: 'Remove metadata template',
      description:
        'Delete a metadata template and its instances.\nThis deletion is permanent and can not be reversed.',
      operationId: 'delete_metadata_templates_id_id_schema',
    },
  })
  .get('/metadata_templates/:template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetadataTemplatesModel.get_metadata_templates_idParams,
    response: { 200: 'MetadataTemplate', 400: 'MetadataTemplate', default: 'ClientError' },
    detail: {
      tags: ['Metadata templates'],
      summary: 'Get metadata template by ID',
      description: 'Retrieves a metadata template by its ID.',
      operationId: 'get_metadata_templates_id',
    },
  })
  .get('/metadata_templates/global', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetadataTemplatesModel.get_metadata_templates_globalQuery,
    response: { 200: 'MetadataTemplates', 400: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Metadata templates'],
      summary: 'List all global metadata templates',
      description:
        'Used to retrieve all generic, global metadata templates available to all\nenterprises using Box.',
      operationId: 'get_metadata_templates_global',
    },
  })
  .get('/metadata_templates/enterprise', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetadataTemplatesModel.get_metadata_templates_enterpriseQuery,
    response: { 200: 'MetadataTemplates', 400: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Metadata templates'],
      summary: 'List all metadata templates for enterprise',
      description:
        "Used to retrieve all metadata templates created to be used specifically within\nthe user's enterprise.",
      operationId: 'get_metadata_templates_enterprise',
    },
  })
  .post('/metadata_templates/schema', ({ body }) => { throw new Error('Not implemented') }, {
    body: MetadataTemplatesModel.post_metadata_templates_schemaBody,
    response: {
      201: 'MetadataTemplate',
      400: 'ClientError',
      403: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata templates'],
      summary: 'Create metadata template',
      description: 'Creates a new metadata template that can be applied to\nfiles and folders.',
      operationId: 'post_metadata_templates_schema',
    },
  })
  .post('/metadata_templates/schema#classifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: MetadataTemplatesModel.postMetadataTemplatesSchemaClassificationsBody,
    response: {
      200: 'ClassificationTemplate',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Classifications'],
      summary: 'Add initial classifications',
      description:
        'When an enterprise does not yet have any classifications, this API call\ninitializes the classification template with an initial set of\nclassifications.\n\nIf an enterprise already has a classification, the template will already\nexist and instead an API call should be made to add additional\nclassifications.',
      operationId: 'post_metadata_templates_schema#classifications',
    },
  })
  .get(
    '/metadata_templates/:template_id/:template_key/fields/:field_key/options',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: MetadataTemplatesModel.get_metadata_templates_id_id_fields_id_optionsParams,
      query: MetadataTemplatesModel.get_metadata_templates_id_id_fields_id_optionsQuery,
      response: { 200: 'MetadataTaxonomyNodes', 400: 'ClientError', default: 'ClientError' },
      detail: {
        tags: ['Metadata taxonomies'],
        summary: "List metadata template's options for taxonomy field",
        description:
          'Used to retrieve metadata taxonomy nodes which are available for the taxonomy field based \non its configuration and the parameters specified. \nResults are sorted in lexicographic order unless a `query` parameter is passed. \nWith a `query` parameter specified, results are sorted in order of relevance.',
        operationId: 'get_metadata_templates_id_id_fields_id_options',
      },
    },
  )
