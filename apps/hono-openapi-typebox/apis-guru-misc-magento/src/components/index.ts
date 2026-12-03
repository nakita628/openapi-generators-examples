import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AnalyticsDataLinkInterfaceSchema = Type.Object(
  { initialization_vector: Type.String(), url: Type.String() },
  {
    ref: 'analytics-data-link-interface',
    description:
      'Interface LinkInterface Represents link with collected data and initialized vector for decryption.',
  },
)

export type AnalyticsDataLinkInterface = Static<typeof AnalyticsDataLinkInterfaceSchema>

export const AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'asynchronous-operations-data-bulk-summary-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\BulkSummaryInterface',
  },
)

export type AsynchronousOperationsDataBulkSummaryExtensionInterface = Static<
  typeof AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema
>

export const AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema = Type.Object(
  {
    error_code: Type.Integer({ description: 'Error code' }),
    id: Type.Integer({ description: 'Id' }),
    result_message: Type.String({ description: 'Result message' }),
    status: Type.Integer({ description: 'Operation status' }),
  },
  {
    ref: 'asynchronous-operations-data-summary-operation-status-interface',
    description:
      "Getter Class OperationsStatusInterface Instead of OperationInterface this class don't provide all operation data and not responsive to set any data, just to get operation data without serialized_data and result_serialized_data",
  },
)

export type AsynchronousOperationsDataSummaryOperationStatusInterface = Static<
  typeof AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema
>

export const AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema = Type.Object(
  {
    bulk_id: Type.String({ description: 'Bulk uuid' }),
    description: Type.String({ description: 'Bulk description' }),
    extension_attributes: Type.Optional(
      AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema,
    ),
    operation_count: Type.Integer({
      description: 'Total number of operations scheduled in scope of this bulk',
    }),
    operations_list: Type.Array(AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema, {
      description: 'List of operation with statuses (short data).',
    }),
    start_time: Type.String({ description: 'Bulk scheduled time' }),
    user_id: Type.Integer({ description: 'User id' }),
  },
  {
    ref: 'asynchronous-operations-data-bulk-operations-status-interface',
    description:
      'Interface BulkStatusInterface Bulk summary data with list of operations items summary data.',
  },
)

export type AsynchronousOperationsDataBulkOperationsStatusInterface = Static<
  typeof AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema
>

export const AsynchronousOperationsDataOperationExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'asynchronous-operations-data-operation-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\OperationInterface',
  },
)

export type AsynchronousOperationsDataOperationExtensionInterface = Static<
  typeof AsynchronousOperationsDataOperationExtensionInterfaceSchema
>

export const AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema = Type.Object(
  {
    bulk_uuid: Type.String({ description: 'Bulk uuid' }),
    error_code: Type.Integer({ description: 'Error code' }),
    extension_attributes: Type.Optional(
      AsynchronousOperationsDataOperationExtensionInterfaceSchema,
    ),
    id: Type.Integer({ description: 'Id' }),
    result_message: Type.String({ description: 'Result message' }),
    result_serialized_data: Type.String({ description: 'Serialized Data' }),
    serialized_data: Type.String({ description: 'Data' }),
    status: Type.Integer({ description: 'Operation status' }),
    topic_name: Type.String({ description: 'Queue Topic' }),
  },
  { ref: 'asynchronous-operations-data-detailed-operation-status-interface', description: '' },
)

export type AsynchronousOperationsDataDetailedOperationStatusInterface = Static<
  typeof AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema
>

export const AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema = Type.Object(
  {
    bulk_id: Type.String({ description: 'Bulk uuid' }),
    description: Type.String({ description: 'Bulk description' }),
    extension_attributes: Type.Optional(
      AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema,
    ),
    operation_count: Type.Integer({
      description: 'Total number of operations scheduled in scope of this bulk',
    }),
    operations_list: Type.Array(AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema, {
      description: 'Operations list.',
    }),
    start_time: Type.String({ description: 'Bulk scheduled time' }),
    user_id: Type.Integer({ description: 'User id' }),
  },
  {
    ref: 'asynchronous-operations-data-detailed-bulk-operations-status-interface',
    description:
      'Interface BulkStatusInterface Bulk summary data with list of operations items full data.',
  },
)

export type AsynchronousOperationsDataDetailedBulkOperationsStatusInterface = Static<
  typeof AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema
>

export const BundleDataBundleOptionExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'bundle-data-bundle-option-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\BundleOptionInterface',
  },
)

export type BundleDataBundleOptionExtensionInterface = Static<
  typeof BundleDataBundleOptionExtensionInterfaceSchema
>

export const BundleDataBundleOptionInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(BundleDataBundleOptionExtensionInterfaceSchema),
    option_id: Type.Integer({ description: 'Bundle option id.' }),
    option_qty: Type.Integer({ description: 'Bundle option quantity.' }),
    option_selections: Type.Array(Type.Integer(), { description: 'Bundle option selection ids.' }),
  },
  { ref: 'bundle-data-bundle-option-interface', description: 'Interface BundleOptionInterface' },
)

export type BundleDataBundleOptionInterface = Static<typeof BundleDataBundleOptionInterfaceSchema>

export const BundleDataLinkExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'bundle-data-link-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\LinkInterface',
  },
)

export type BundleDataLinkExtensionInterface = Static<typeof BundleDataLinkExtensionInterfaceSchema>

export const BundleDataLinkInterfaceSchema = Type.Object(
  {
    can_change_quantity: Type.Optional(
      Type.Integer({ description: 'Whether quantity could be changed' }),
    ),
    extension_attributes: Type.Optional(BundleDataLinkExtensionInterfaceSchema),
    id: Type.Optional(Type.String({ description: 'The identifier' })),
    is_default: Type.Boolean({ description: 'Is default' }),
    option_id: Type.Optional(Type.Integer({ description: 'Option id' })),
    position: Type.Optional(Type.Integer({ description: 'Position' })),
    price: Type.Number({ description: 'Price' }),
    price_type: Type.Integer({ description: 'Price type' }),
    qty: Type.Optional(Type.Number({ description: 'Qty' })),
    sku: Type.Optional(Type.String({ description: 'Linked product sku' })),
  },
  { ref: 'bundle-data-link-interface', description: 'Interface LinkInterface' },
)

export type BundleDataLinkInterface = Static<typeof BundleDataLinkInterfaceSchema>

export const BundleDataOptionExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'bundle-data-option-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionInterface',
  },
)

export type BundleDataOptionExtensionInterface = Static<
  typeof BundleDataOptionExtensionInterfaceSchema
>

export const BundleDataOptionInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(BundleDataOptionExtensionInterfaceSchema),
    option_id: Type.Optional(Type.Integer({ description: 'Option id' })),
    position: Type.Optional(Type.Integer({ description: 'Option position' })),
    product_links: Type.Optional(
      Type.Array(BundleDataLinkInterfaceSchema, { description: 'Product links' }),
    ),
    required: Type.Optional(Type.Boolean({ description: 'Is required option' })),
    sku: Type.Optional(Type.String({ description: 'Product sku' })),
    title: Type.Optional(Type.String({ description: 'Option title' })),
    type: Type.Optional(Type.String({ description: 'Input type' })),
  },
  { ref: 'bundle-data-option-interface', description: 'Interface OptionInterface' },
)

export type BundleDataOptionInterface = Static<typeof BundleDataOptionInterfaceSchema>

export const BundleDataOptionTypeExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'bundle-data-option-type-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionTypeInterface',
  },
)

export type BundleDataOptionTypeExtensionInterface = Static<
  typeof BundleDataOptionTypeExtensionInterfaceSchema
>

export const BundleDataOptionTypeInterfaceSchema = Type.Object(
  {
    code: Type.String({ description: 'Type code' }),
    extension_attributes: Type.Optional(BundleDataOptionTypeExtensionInterfaceSchema),
    label: Type.String({ description: 'Type label' }),
  },
  { ref: 'bundle-data-option-type-interface', description: 'Interface OptionTypeInterface' },
)

export type BundleDataOptionTypeInterface = Static<typeof BundleDataOptionTypeInterfaceSchema>

export const CatalogDataBasePriceExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-base-price-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\BasePriceInterface',
  },
)

export type CatalogDataBasePriceExtensionInterface = Static<
  typeof CatalogDataBasePriceExtensionInterfaceSchema
>

export const CatalogDataBasePriceInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(CatalogDataBasePriceExtensionInterfaceSchema),
    price: Type.Number({ description: 'Price.' }),
    sku: Type.String({ description: 'SKU.' }),
    store_id: Type.Integer({ description: 'Store id.' }),
  },
  { ref: 'catalog-data-base-price-interface', description: 'Price interface.' },
)

export type CatalogDataBasePriceInterface = Static<typeof CatalogDataBasePriceInterfaceSchema>

export const FrameworkAttributeInterfaceSchema = Type.Object(
  {
    attribute_code: Type.String({ description: 'Attribute code' }),
    value: Type.String({ description: 'Attribute value' }),
  },
  { ref: 'framework-attribute-interface', description: 'Interface for custom attribute value.' },
)

export type FrameworkAttributeInterface = Static<typeof FrameworkAttributeInterfaceSchema>

export const CatalogDataEavAttributeExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-eav-attribute-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\EavAttributeInterface',
  },
)

export type CatalogDataEavAttributeExtensionInterface = Static<
  typeof CatalogDataEavAttributeExtensionInterfaceSchema
>

export const EavDataAttributeFrontendLabelInterfaceSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'Option label' })),
    store_id: Type.Optional(Type.Integer({ description: 'Store id' })),
  },
  {
    ref: 'eav-data-attribute-frontend-label-interface',
    description: 'Interface AttributeFrontendLabelInterface',
  },
)

export type EavDataAttributeFrontendLabelInterface = Static<
  typeof EavDataAttributeFrontendLabelInterfaceSchema
>

export const EavDataAttributeOptionLabelInterfaceSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'Option label' })),
    store_id: Type.Optional(Type.Integer({ description: 'Store id' })),
  },
  {
    ref: 'eav-data-attribute-option-label-interface',
    description: 'Interface AttributeOptionLabelInterface',
  },
)

export type EavDataAttributeOptionLabelInterface = Static<
  typeof EavDataAttributeOptionLabelInterfaceSchema
>

export const EavDataAttributeOptionInterfaceSchema = Type.Object(
  {
    is_default: Type.Optional(Type.Boolean({ description: 'Default' })),
    label: Type.String({ description: 'Option label' }),
    sort_order: Type.Optional(Type.Integer({ description: 'Option order' })),
    store_labels: Type.Optional(
      Type.Array(EavDataAttributeOptionLabelInterfaceSchema, {
        description: 'Option label for store scopes',
      }),
    ),
    value: Type.String({ description: 'Option value' }),
  },
  { ref: 'eav-data-attribute-option-interface', description: 'Created from:' },
)

export type EavDataAttributeOptionInterface = Static<typeof EavDataAttributeOptionInterfaceSchema>

export const EavDataAttributeValidationRuleInterfaceSchema = Type.Object(
  {
    key: Type.String({ description: 'Object key' }),
    value: Type.String({ description: 'Object value' }),
  },
  {
    ref: 'eav-data-attribute-validation-rule-interface',
    description: 'Interface AttributeValidationRuleInterface',
  },
)

export type EavDataAttributeValidationRuleInterface = Static<
  typeof EavDataAttributeValidationRuleInterfaceSchema
>

export const CatalogDataCategoryAttributeInterfaceSchema = Type.Object(
  {
    apply_to: Type.Optional(
      Type.Array(Type.String(), { description: 'Apply to value for the element' }),
    ),
    attribute_code: Type.String({ description: 'Code of the attribute.' }),
    attribute_id: Type.Optional(Type.Integer({ description: 'Id of the attribute.' })),
    backend_model: Type.Optional(Type.String({ description: 'Backend model' })),
    backend_type: Type.Optional(Type.String({ description: 'Backend type.' })),
    custom_attributes: Type.Optional(
      Type.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    default_frontend_label: Type.Optional(
      Type.String({ description: 'Frontend label for default store' }),
    ),
    default_value: Type.Optional(Type.String({ description: 'Default value for the element.' })),
    entity_type_id: Type.String({ description: 'Entity type id' }),
    extension_attributes: Type.Optional(CatalogDataEavAttributeExtensionInterfaceSchema),
    frontend_class: Type.Optional(Type.String({ description: 'Frontend class of attribute' })),
    frontend_input: Type.String({ description: 'HTML for input element.' }),
    frontend_labels: Type.Array(EavDataAttributeFrontendLabelInterfaceSchema, {
      description: 'Frontend label for each store',
    }),
    is_comparable: Type.Optional(
      Type.String({ description: 'The attribute can be compared on the frontend' }),
    ),
    is_filterable: Type.Optional(Type.Boolean({ description: 'It used in layered navigation' })),
    is_filterable_in_grid: Type.Optional(
      Type.Boolean({ description: 'It is filterable in catalog product grid' }),
    ),
    is_filterable_in_search: Type.Optional(
      Type.Boolean({ description: 'It is used in search results layered navigation' }),
    ),
    is_html_allowed_on_front: Type.Optional(
      Type.Boolean({ description: 'The HTML tags are allowed on the frontend' }),
    ),
    is_required: Type.Boolean({ description: 'Attribute is required.' }),
    is_searchable: Type.Optional(
      Type.String({ description: 'The attribute can be used in Quick Search' }),
    ),
    is_unique: Type.Optional(Type.String({ description: 'This is a unique attribute' })),
    is_used_for_promo_rules: Type.Optional(
      Type.String({ description: 'The attribute can be used for promo rules' }),
    ),
    is_used_in_grid: Type.Optional(
      Type.Boolean({ description: 'It is used in catalog product grid' }),
    ),
    is_user_defined: Type.Optional(
      Type.Boolean({ description: 'Current attribute has been defined by a user.' }),
    ),
    is_visible: Type.Optional(Type.Boolean({ description: 'Attribute is visible on frontend.' })),
    is_visible_in_advanced_search: Type.Optional(
      Type.String({ description: 'The attribute can be used in Advanced Search' }),
    ),
    is_visible_in_grid: Type.Optional(
      Type.Boolean({ description: 'It is visible in catalog product grid' }),
    ),
    is_visible_on_front: Type.Optional(
      Type.String({ description: 'The attribute is visible on the frontend' }),
    ),
    is_wysiwyg_enabled: Type.Optional(Type.Boolean({ description: 'WYSIWYG flag' })),
    note: Type.Optional(Type.String({ description: 'The note attribute for the element.' })),
    options: Type.Optional(
      Type.Array(EavDataAttributeOptionInterfaceSchema, {
        description: 'Options of the attribute (key => value pairs for select)',
      }),
    ),
    position: Type.Optional(Type.Integer({ description: 'Position' })),
    scope: Type.Optional(Type.String({ description: 'Attribute scope' })),
    source_model: Type.Optional(Type.String({ description: 'Source model' })),
    used_for_sort_by: Type.Optional(
      Type.Boolean({ description: 'It is used for sorting in product listing' }),
    ),
    used_in_product_listing: Type.Optional(
      Type.String({ description: 'The attribute can be used in product listing' }),
    ),
    validation_rules: Type.Optional(
      Type.Array(EavDataAttributeValidationRuleInterfaceSchema, {
        description: 'Validation rules.',
      }),
    ),
  },
  { ref: 'catalog-data-category-attribute-interface', description: '' },
)

export type CatalogDataCategoryAttributeInterface = Static<
  typeof CatalogDataCategoryAttributeInterfaceSchema
>

export const FrameworkFilterSchema = Type.Object(
  {
    condition_type: Type.Optional(Type.String({ description: 'Condition type' })),
    field: Type.String({ description: 'Field' }),
    value: Type.String({ description: 'Value' }),
  },
  {
    ref: 'framework-filter',
    description: 'Filter which can be used by any methods from service layer.',
  },
)

export type FrameworkFilter = Static<typeof FrameworkFilterSchema>

export const FrameworkSearchFilterGroupSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Array(FrameworkFilterSchema, { description: 'A list of filters in this group' }),
    ),
  },
  {
    ref: 'framework-search-filter-group',
    description: 'Groups two or more filters together using a logical OR',
  },
)

export type FrameworkSearchFilterGroup = Static<typeof FrameworkSearchFilterGroupSchema>

export const FrameworkSortOrderSchema = Type.Object(
  {
    direction: Type.String({ description: 'Sorting direction.' }),
    field: Type.String({ description: 'Sorting field.' }),
  },
  { ref: 'framework-sort-order', description: 'Data object for sort order.' },
)

export type FrameworkSortOrder = Static<typeof FrameworkSortOrderSchema>

export const FrameworkSearchCriteriaInterfaceSchema = Type.Object(
  {
    current_page: Type.Optional(Type.Integer({ description: 'Current page.' })),
    filter_groups: Type.Array(FrameworkSearchFilterGroupSchema, {
      description: 'A list of filter groups.',
    }),
    page_size: Type.Optional(Type.Integer({ description: 'Page size.' })),
    sort_orders: Type.Optional(
      Type.Array(FrameworkSortOrderSchema, { description: 'Sort order.' }),
    ),
  },
  { ref: 'framework-search-criteria-interface', description: 'Search criteria interface.' },
)

export type FrameworkSearchCriteriaInterface = Static<typeof FrameworkSearchCriteriaInterfaceSchema>

export const CatalogDataCategoryAttributeSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(CatalogDataCategoryAttributeInterfaceSchema, {
      description: 'Attributes list.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  { ref: 'catalog-data-category-attribute-search-results-interface', description: '' },
)

export type CatalogDataCategoryAttributeSearchResultsInterface = Static<
  typeof CatalogDataCategoryAttributeSearchResultsInterfaceSchema
>

export const CatalogDataCategoryExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-category-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryInterface',
  },
)

export type CatalogDataCategoryExtensionInterface = Static<
  typeof CatalogDataCategoryExtensionInterfaceSchema
>

export const CatalogDataCategoryInterfaceSchema = Type.Object(
  {
    available_sort_by: Type.Optional(Type.Array(Type.String())),
    children: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    custom_attributes: Type.Optional(
      Type.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    extension_attributes: Type.Optional(CatalogDataCategoryExtensionInterfaceSchema),
    id: Type.Optional(Type.Integer()),
    include_in_menu: Type.Optional(Type.Boolean()),
    is_active: Type.Optional(Type.Boolean({ description: 'Whether category is active' })),
    level: Type.Optional(Type.Integer({ description: 'Category level' })),
    name: Type.Optional(Type.String({ description: 'Category name' })),
    parent_id: Type.Optional(Type.Integer({ description: 'Parent category ID' })),
    path: Type.Optional(Type.String()),
    position: Type.Optional(Type.Integer({ description: 'Category position' })),
    updated_at: Type.Optional(Type.String()),
  },
  { ref: 'catalog-data-category-interface', description: '' },
)

export type CatalogDataCategoryInterface = Static<typeof CatalogDataCategoryInterfaceSchema>

export const CatalogDataCategoryLinkExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-category-link-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryLinkInterface',
  },
)

export type CatalogDataCategoryLinkExtensionInterface = Static<
  typeof CatalogDataCategoryLinkExtensionInterfaceSchema
>

export const CatalogDataCategoryLinkInterfaceSchema = Type.Object(
  {
    category_id: Type.String({ description: 'Category id' }),
    extension_attributes: Type.Optional(CatalogDataCategoryLinkExtensionInterfaceSchema),
    position: Type.Optional(Type.Integer()),
  },
  { ref: 'catalog-data-category-link-interface', description: '' },
)

export type CatalogDataCategoryLinkInterface = Static<typeof CatalogDataCategoryLinkInterfaceSchema>

export const CatalogDataCategoryProductLinkExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-category-product-link-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryProductLinkInterface',
  },
)

export type CatalogDataCategoryProductLinkExtensionInterface = Static<
  typeof CatalogDataCategoryProductLinkExtensionInterfaceSchema
>

export const CatalogDataCategoryProductLinkInterfaceSchema = Type.Object(
  {
    category_id: Type.String({ description: 'Category id' }),
    extension_attributes: Type.Optional(CatalogDataCategoryProductLinkExtensionInterfaceSchema),
    position: Type.Optional(Type.Integer()),
    sku: Type.Optional(Type.String()),
  },
  { ref: 'catalog-data-category-product-link-interface', description: '' },
)

export type CatalogDataCategoryProductLinkInterface = Static<
  typeof CatalogDataCategoryProductLinkInterfaceSchema
>

export const CatalogDataCategorySearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(CatalogDataCategoryInterfaceSchema, { description: 'Categories' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  { ref: 'catalog-data-category-search-results-interface', description: '' },
)

export type CatalogDataCategorySearchResultsInterface = Static<
  typeof CatalogDataCategorySearchResultsInterfaceSchema
>

export const CatalogDataCategoryTreeInterfaceSchema = Type.Cyclic(
  {
    CatalogDataCategoryTreeInterfaceSchema: Type.Object(
      {
        children_data: Type.Array(Type.Ref('CatalogDataCategoryTreeInterfaceSchema')),
        id: Type.Optional(Type.Integer()),
        is_active: Type.Boolean({ description: 'Whether category is active' }),
        level: Type.Integer({ description: 'Category level' }),
        name: Type.String({ description: 'Category name' }),
        parent_id: Type.Integer({ description: 'Parent category ID' }),
        position: Type.Integer({ description: 'Category position' }),
        product_count: Type.Integer({ description: 'Product count' }),
      },
      { description: '' },
    ),
  },
  'CatalogDataCategoryTreeInterfaceSchema',
  { ref: 'catalog-data-category-tree-interface' },
)

export type CatalogDataCategoryTreeInterface = Static<typeof CatalogDataCategoryTreeInterfaceSchema>

export const CatalogDataCostExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-cost-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CostInterface',
  },
)

export type CatalogDataCostExtensionInterface = Static<
  typeof CatalogDataCostExtensionInterfaceSchema
>

export const CatalogDataCostInterfaceSchema = Type.Object(
  {
    cost: Type.Number({ description: 'Cost value.' }),
    extension_attributes: Type.Optional(CatalogDataCostExtensionInterfaceSchema),
    sku: Type.String({ description: 'SKU.' }),
    store_id: Type.Integer({ description: 'Store id.' }),
  },
  { ref: 'catalog-data-cost-interface', description: 'Cost interface.' },
)

export type CatalogDataCostInterface = Static<typeof CatalogDataCostInterfaceSchema>

export const FrameworkDataImageContentInterfaceSchema = Type.Object(
  {
    base64_encoded_data: Type.String({ description: 'Media data (base64 encoded content)' }),
    name: Type.String({ description: 'Image name' }),
    type: Type.String({ description: 'MIME type' }),
  },
  { ref: 'framework-data-image-content-interface', description: 'Image Content data interface' },
)

export type FrameworkDataImageContentInterface = Static<
  typeof FrameworkDataImageContentInterfaceSchema
>

export const CatalogDataCustomOptionExtensionInterfaceSchema = Type.Object(
  { file_info: Type.Optional(FrameworkDataImageContentInterfaceSchema) },
  {
    ref: 'catalog-data-custom-option-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CustomOptionInterface',
  },
)

export type CatalogDataCustomOptionExtensionInterface = Static<
  typeof CatalogDataCustomOptionExtensionInterfaceSchema
>

export const CatalogDataCustomOptionInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(CatalogDataCustomOptionExtensionInterfaceSchema),
    option_id: Type.String({ description: 'Option id' }),
    option_value: Type.String({ description: 'Option value' }),
  },
  { ref: 'catalog-data-custom-option-interface', description: 'Interface CustomOptionInterface' },
)

export type CatalogDataCustomOptionInterface = Static<typeof CatalogDataCustomOptionInterfaceSchema>

export const CatalogDataPriceUpdateResultExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-price-update-result-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface',
  },
)

export type CatalogDataPriceUpdateResultExtensionInterface = Static<
  typeof CatalogDataPriceUpdateResultExtensionInterfaceSchema
>

export const CatalogDataPriceUpdateResultInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(CatalogDataPriceUpdateResultExtensionInterfaceSchema),
    message: Type.String({
      description:
        'Error message, that contains description of error occurred during price update.',
    }),
    parameters: Type.Array(Type.String(), {
      description: 'Parameters, that could be displayed in error message placeholders.',
    }),
  },
  {
    ref: 'catalog-data-price-update-result-interface',
    description: 'Interface returned in case of incorrect price passed to efficient price API.',
  },
)

export type CatalogDataPriceUpdateResultInterface = Static<
  typeof CatalogDataPriceUpdateResultInterfaceSchema
>

export const CatalogDataProductAttributeInterfaceSchema = Type.Object(
  {
    apply_to: Type.Optional(
      Type.Array(Type.String(), { description: 'Apply to value for the element' }),
    ),
    attribute_code: Type.String({ description: 'Code of the attribute.' }),
    attribute_id: Type.Optional(Type.Integer({ description: 'Id of the attribute.' })),
    backend_model: Type.Optional(Type.String({ description: 'Backend model' })),
    backend_type: Type.Optional(Type.String({ description: 'Backend type.' })),
    custom_attributes: Type.Optional(
      Type.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    default_frontend_label: Type.Optional(
      Type.String({ description: 'Frontend label for default store' }),
    ),
    default_value: Type.Optional(Type.String({ description: 'Default value for the element.' })),
    entity_type_id: Type.String({ description: 'Entity type id' }),
    extension_attributes: Type.Optional(CatalogDataEavAttributeExtensionInterfaceSchema),
    frontend_class: Type.Optional(Type.String({ description: 'Frontend class of attribute' })),
    frontend_input: Type.String({ description: 'HTML for input element.' }),
    frontend_labels: Type.Array(EavDataAttributeFrontendLabelInterfaceSchema, {
      description: 'Frontend label for each store',
    }),
    is_comparable: Type.Optional(
      Type.String({ description: 'The attribute can be compared on the frontend' }),
    ),
    is_filterable: Type.Optional(Type.Boolean({ description: 'It used in layered navigation' })),
    is_filterable_in_grid: Type.Optional(
      Type.Boolean({ description: 'It is filterable in catalog product grid' }),
    ),
    is_filterable_in_search: Type.Optional(
      Type.Boolean({ description: 'It is used in search results layered navigation' }),
    ),
    is_html_allowed_on_front: Type.Optional(
      Type.Boolean({ description: 'The HTML tags are allowed on the frontend' }),
    ),
    is_required: Type.Boolean({ description: 'Attribute is required.' }),
    is_searchable: Type.Optional(
      Type.String({ description: 'The attribute can be used in Quick Search' }),
    ),
    is_unique: Type.Optional(Type.String({ description: 'This is a unique attribute' })),
    is_used_for_promo_rules: Type.Optional(
      Type.String({ description: 'The attribute can be used for promo rules' }),
    ),
    is_used_in_grid: Type.Optional(
      Type.Boolean({ description: 'It is used in catalog product grid' }),
    ),
    is_user_defined: Type.Optional(
      Type.Boolean({ description: 'Current attribute has been defined by a user.' }),
    ),
    is_visible: Type.Optional(Type.Boolean({ description: 'Attribute is visible on frontend.' })),
    is_visible_in_advanced_search: Type.Optional(
      Type.String({ description: 'The attribute can be used in Advanced Search' }),
    ),
    is_visible_in_grid: Type.Optional(
      Type.Boolean({ description: 'It is visible in catalog product grid' }),
    ),
    is_visible_on_front: Type.Optional(
      Type.String({ description: 'The attribute is visible on the frontend' }),
    ),
    is_wysiwyg_enabled: Type.Optional(Type.Boolean({ description: 'WYSIWYG flag' })),
    note: Type.Optional(Type.String({ description: 'The note attribute for the element.' })),
    options: Type.Optional(
      Type.Array(EavDataAttributeOptionInterfaceSchema, {
        description: 'Options of the attribute (key => value pairs for select)',
      }),
    ),
    position: Type.Optional(Type.Integer({ description: 'Position' })),
    scope: Type.Optional(Type.String({ description: 'Attribute scope' })),
    source_model: Type.Optional(Type.String({ description: 'Source model' })),
    used_for_sort_by: Type.Optional(
      Type.Boolean({ description: 'It is used for sorting in product listing' }),
    ),
    used_in_product_listing: Type.Optional(
      Type.String({ description: 'The attribute can be used in product listing' }),
    ),
    validation_rules: Type.Optional(
      Type.Array(EavDataAttributeValidationRuleInterfaceSchema, {
        description: 'Validation rules.',
      }),
    ),
  },
  { ref: 'catalog-data-product-attribute-interface', description: '' },
)

export type CatalogDataProductAttributeInterface = Static<
  typeof CatalogDataProductAttributeInterfaceSchema
>

export const FrameworkDataVideoContentInterfaceSchema = Type.Object(
  {
    media_type: Type.String({ description: 'MIME type' }),
    video_description: Type.String({ description: 'Video Description' }),
    video_metadata: Type.String({ description: 'Metadata' }),
    video_provider: Type.String({ description: 'Provider' }),
    video_title: Type.String({ description: 'Title' }),
    video_url: Type.String({ description: 'Video URL' }),
  },
  { ref: 'framework-data-video-content-interface', description: 'Video Content data interface' },
)

export type FrameworkDataVideoContentInterface = Static<
  typeof FrameworkDataVideoContentInterfaceSchema
>

export const CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema = Type.Object(
  { video_content: Type.Optional(FrameworkDataVideoContentInterfaceSchema) },
  {
    ref: 'catalog-data-product-attribute-media-gallery-entry-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeMediaGalleryEntryInterface',
  },
)

export type CatalogDataProductAttributeMediaGalleryEntryExtensionInterface = Static<
  typeof CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema
>

export const CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema = Type.Object(
  {
    content: Type.Optional(FrameworkDataImageContentInterfaceSchema),
    disabled: Type.Boolean({ description: 'If gallery entry is hidden from product page' }),
    extension_attributes: Type.Optional(
      CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema,
    ),
    file: Type.Optional(Type.String({ description: 'File path' })),
    id: Type.Optional(Type.Integer({ description: 'Gallery entry ID' })),
    label: Type.String({ description: 'Gallery entry alternative text' }),
    media_type: Type.String({ description: 'Media type' }),
    position: Type.Integer({ description: 'Gallery entry position (sort order)' }),
    types: Type.Array(Type.String(), {
      description: 'Gallery entry image types (thumbnail, image, small_image etc)',
    }),
  },
  { ref: 'catalog-data-product-attribute-media-gallery-entry-interface', description: '' },
)

export type CatalogDataProductAttributeMediaGalleryEntryInterface = Static<
  typeof CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema
>

export const CatalogDataProductAttributeSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(CatalogDataProductAttributeInterfaceSchema, {
      description: 'Attributes list.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  { ref: 'catalog-data-product-attribute-search-results-interface', description: '' },
)

export type CatalogDataProductAttributeSearchResultsInterface = Static<
  typeof CatalogDataProductAttributeSearchResultsInterfaceSchema
>

export const CatalogDataProductAttributeTypeExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-product-attribute-type-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeTypeInterface',
  },
)

export type CatalogDataProductAttributeTypeExtensionInterface = Static<
  typeof CatalogDataProductAttributeTypeExtensionInterfaceSchema
>

export const CatalogDataProductAttributeTypeInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(CatalogDataProductAttributeTypeExtensionInterfaceSchema),
    label: Type.String({ description: 'Type label' }),
    value: Type.String({ description: 'Value' }),
  },
  { ref: 'catalog-data-product-attribute-type-interface', description: '' },
)

export type CatalogDataProductAttributeTypeInterface = Static<
  typeof CatalogDataProductAttributeTypeInterfaceSchema
>

export const CatalogDataProductCustomOptionExtensionInterfaceSchema = Type.Object(
  { vertex_flex_field: Type.Optional(Type.String()) },
  {
    ref: 'catalog-data-product-custom-option-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionInterface',
  },
)

export type CatalogDataProductCustomOptionExtensionInterface = Static<
  typeof CatalogDataProductCustomOptionExtensionInterfaceSchema
>

export const CatalogDataProductCustomOptionValuesInterfaceSchema = Type.Object(
  {
    option_type_id: Type.Optional(Type.Integer({ description: 'Option type id' })),
    price: Type.Number({ description: 'Price' }),
    price_type: Type.String({ description: 'Price type' }),
    sku: Type.Optional(Type.String({ description: 'Sku' })),
    sort_order: Type.Integer({ description: 'Sort order' }),
    title: Type.String({ description: 'Option title' }),
  },
  { ref: 'catalog-data-product-custom-option-values-interface', description: '' },
)

export type CatalogDataProductCustomOptionValuesInterface = Static<
  typeof CatalogDataProductCustomOptionValuesInterfaceSchema
>

export const CatalogDataProductCustomOptionInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(CatalogDataProductCustomOptionExtensionInterfaceSchema),
    file_extension: Type.Optional(Type.String()),
    image_size_x: Type.Optional(Type.Integer()),
    image_size_y: Type.Optional(Type.Integer()),
    is_require: Type.Boolean({ description: 'Is require' }),
    max_characters: Type.Optional(Type.Integer()),
    option_id: Type.Optional(Type.Integer({ description: 'Option id' })),
    price: Type.Optional(Type.Number({ description: 'Price' })),
    price_type: Type.Optional(Type.String({ description: 'Price type' })),
    product_sku: Type.String({ description: 'Product SKU' }),
    sku: Type.Optional(Type.String({ description: 'Sku' })),
    sort_order: Type.Integer({ description: 'Sort order' }),
    title: Type.String({ description: 'Option title' }),
    type: Type.String({ description: 'Option type' }),
    values: Type.Optional(Type.Array(CatalogDataProductCustomOptionValuesInterfaceSchema)),
  },
  { ref: 'catalog-data-product-custom-option-interface', description: '' },
)

export type CatalogDataProductCustomOptionInterface = Static<
  typeof CatalogDataProductCustomOptionInterfaceSchema
>

export const CatalogDataProductCustomOptionTypeExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-product-custom-option-type-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionTypeInterface',
  },
)

export type CatalogDataProductCustomOptionTypeExtensionInterface = Static<
  typeof CatalogDataProductCustomOptionTypeExtensionInterfaceSchema
>

export const CatalogDataProductCustomOptionTypeInterfaceSchema = Type.Object(
  {
    code: Type.String({ description: 'Option type code' }),
    extension_attributes: Type.Optional(CatalogDataProductCustomOptionTypeExtensionInterfaceSchema),
    group: Type.String({ description: 'Option type group' }),
    label: Type.String({ description: 'Option type label' }),
  },
  { ref: 'catalog-data-product-custom-option-type-interface', description: '' },
)

export type CatalogDataProductCustomOptionTypeInterface = Static<
  typeof CatalogDataProductCustomOptionTypeInterfaceSchema
>

export const ConfigurableProductDataOptionExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'configurable-product-data-option-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionInterface',
  },
)

export type ConfigurableProductDataOptionExtensionInterface = Static<
  typeof ConfigurableProductDataOptionExtensionInterfaceSchema
>

export const ConfigurableProductDataOptionValueExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'configurable-product-data-option-value-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionValueInterface',
  },
)

export type ConfigurableProductDataOptionValueExtensionInterface = Static<
  typeof ConfigurableProductDataOptionValueExtensionInterfaceSchema
>

export const ConfigurableProductDataOptionValueInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(ConfigurableProductDataOptionValueExtensionInterfaceSchema),
    value_index: Type.Integer(),
  },
  {
    ref: 'configurable-product-data-option-value-interface',
    description: 'Interface OptionValueInterface',
  },
)

export type ConfigurableProductDataOptionValueInterface = Static<
  typeof ConfigurableProductDataOptionValueInterfaceSchema
>

export const ConfigurableProductDataOptionInterfaceSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String()),
    extension_attributes: Type.Optional(ConfigurableProductDataOptionExtensionInterfaceSchema),
    id: Type.Optional(Type.Integer()),
    is_use_default: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String()),
    position: Type.Optional(Type.Integer()),
    product_id: Type.Optional(Type.Integer()),
    values: Type.Optional(Type.Array(ConfigurableProductDataOptionValueInterfaceSchema)),
  },
  { ref: 'configurable-product-data-option-interface', description: 'Interface OptionInterface' },
)

export type ConfigurableProductDataOptionInterface = Static<
  typeof ConfigurableProductDataOptionInterfaceSchema
>

export const DownloadableDataLinkExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'downloadable-data-link-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\LinkInterface',
  },
)

export type DownloadableDataLinkExtensionInterface = Static<
  typeof DownloadableDataLinkExtensionInterfaceSchema
>

export const DownloadableDataFileContentExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'downloadable-data-file-content-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\File\\ContentInterface',
  },
)

export type DownloadableDataFileContentExtensionInterface = Static<
  typeof DownloadableDataFileContentExtensionInterfaceSchema
>

export const DownloadableDataFileContentInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(DownloadableDataFileContentExtensionInterfaceSchema),
    file_data: Type.String({ description: 'Data (base64 encoded content)' }),
    name: Type.String({ description: 'File name' }),
  },
  { ref: 'downloadable-data-file-content-interface', description: '' },
)

export type DownloadableDataFileContentInterface = Static<
  typeof DownloadableDataFileContentInterfaceSchema
>

export const DownloadableDataLinkInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(DownloadableDataLinkExtensionInterfaceSchema),
    id: Type.Optional(Type.Integer({ description: 'Sample(or link) id' })),
    is_shareable: Type.Integer({ description: 'Shareable status' }),
    link_file: Type.Optional(Type.String({ description: 'relative file path' })),
    link_file_content: Type.Optional(DownloadableDataFileContentInterfaceSchema),
    link_type: Type.String(),
    link_url: Type.Optional(Type.String({ description: "Link url or null when type is 'file'" })),
    number_of_downloads: Type.Optional(Type.Integer({ description: 'Of downloads per user' })),
    price: Type.Number({ description: 'Price' }),
    sample_file: Type.Optional(Type.String({ description: 'relative file path' })),
    sample_file_content: Type.Optional(DownloadableDataFileContentInterfaceSchema),
    sample_type: Type.String(),
    sample_url: Type.Optional(Type.String({ description: 'file URL' })),
    sort_order: Type.Integer(),
    title: Type.Optional(Type.String()),
  },
  { ref: 'downloadable-data-link-interface', description: '' },
)

export type DownloadableDataLinkInterface = Static<typeof DownloadableDataLinkInterfaceSchema>

export const DownloadableDataSampleExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'downloadable-data-sample-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\SampleInterface',
  },
)

export type DownloadableDataSampleExtensionInterface = Static<
  typeof DownloadableDataSampleExtensionInterfaceSchema
>

export const DownloadableDataSampleInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(DownloadableDataSampleExtensionInterfaceSchema),
    id: Type.Optional(Type.Integer({ description: 'Sample(or link) id' })),
    sample_file: Type.Optional(Type.String({ description: 'relative file path' })),
    sample_file_content: Type.Optional(DownloadableDataFileContentInterfaceSchema),
    sample_type: Type.String(),
    sample_url: Type.Optional(Type.String({ description: 'file URL' })),
    sort_order: Type.Integer({ description: 'Order index for sample' }),
    title: Type.String({ description: 'Title' }),
  },
  { ref: 'downloadable-data-sample-interface', description: '' },
)

export type DownloadableDataSampleInterface = Static<typeof DownloadableDataSampleInterfaceSchema>

export const GiftCardDataGiftcardAmountExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'gift-card-data-giftcard-amount-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftcardAmountInterface',
  },
)

export type GiftCardDataGiftcardAmountExtensionInterface = Static<
  typeof GiftCardDataGiftcardAmountExtensionInterfaceSchema
>

export const GiftCardDataGiftcardAmountInterfaceSchema = Type.Object(
  {
    attribute_id: Type.Integer(),
    extension_attributes: Type.Optional(GiftCardDataGiftcardAmountExtensionInterfaceSchema),
    value: Type.Number(),
    website_id: Type.Integer(),
    website_value: Type.Number(),
  },
  {
    ref: 'gift-card-data-giftcard-amount-interface',
    description:
      'Interface GiftcardAmountInterface: this interface is used to serialize and deserialize EAV attribute giftcard_amounts',
  },
)

export type GiftCardDataGiftcardAmountInterface = Static<
  typeof GiftCardDataGiftcardAmountInterfaceSchema
>

export const CatalogInventoryDataStockItemExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-inventory-data-stock-item-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockItemInterface',
  },
)

export type CatalogInventoryDataStockItemExtensionInterface = Static<
  typeof CatalogInventoryDataStockItemExtensionInterfaceSchema
>

export const CatalogInventoryDataStockItemInterfaceSchema = Type.Object(
  {
    backorders: Type.Integer({ description: 'Backorders status' }),
    enable_qty_increments: Type.Boolean({ description: 'Whether Quantity Increments is enabled' }),
    extension_attributes: Type.Optional(CatalogInventoryDataStockItemExtensionInterfaceSchema),
    is_decimal_divided: Type.Boolean(),
    is_in_stock: Type.Boolean({ description: 'Stock Availability' }),
    is_qty_decimal: Type.Boolean(),
    item_id: Type.Optional(Type.Integer()),
    low_stock_date: Type.String(),
    manage_stock: Type.Boolean({ description: 'Can Manage Stock' }),
    max_sale_qty: Type.Number({ description: 'Maximum Qty Allowed in Shopping Cart data wrapper' }),
    min_qty: Type.Number({ description: 'Minimal quantity available for item status in stock' }),
    min_sale_qty: Type.Number({
      description: 'Minimum Qty Allowed in Shopping Cart or NULL when there is no limitation',
    }),
    notify_stock_qty: Type.Number({ description: 'Notify for Quantity Below data wrapper' }),
    product_id: Type.Optional(Type.Integer()),
    qty: Type.Number(),
    qty_increments: Type.Number({ description: 'Quantity Increments data wrapper' }),
    show_default_notification_message: Type.Boolean(),
    stock_id: Type.Optional(Type.Integer({ description: 'Stock identifier' })),
    stock_status_changed_auto: Type.Integer(),
    use_config_backorders: Type.Boolean(),
    use_config_enable_qty_inc: Type.Boolean(),
    use_config_manage_stock: Type.Boolean(),
    use_config_max_sale_qty: Type.Boolean(),
    use_config_min_qty: Type.Boolean(),
    use_config_min_sale_qty: Type.Integer(),
    use_config_notify_stock_qty: Type.Boolean(),
    use_config_qty_increments: Type.Boolean(),
  },
  { ref: 'catalog-inventory-data-stock-item-interface', description: 'Interface StockItem' },
)

export type CatalogInventoryDataStockItemInterface = Static<
  typeof CatalogInventoryDataStockItemInterfaceSchema
>

export const CatalogDataProductExtensionInterfaceSchema = Type.Object(
  {
    bundle_product_options: Type.Optional(Type.Array(BundleDataOptionInterfaceSchema)),
    category_links: Type.Optional(Type.Array(CatalogDataCategoryLinkInterfaceSchema)),
    configurable_product_links: Type.Optional(Type.Array(Type.Integer())),
    configurable_product_options: Type.Optional(
      Type.Array(ConfigurableProductDataOptionInterfaceSchema),
    ),
    downloadable_product_links: Type.Optional(Type.Array(DownloadableDataLinkInterfaceSchema)),
    downloadable_product_samples: Type.Optional(Type.Array(DownloadableDataSampleInterfaceSchema)),
    giftcard_amounts: Type.Optional(Type.Array(GiftCardDataGiftcardAmountInterfaceSchema)),
    stock_item: Type.Optional(CatalogInventoryDataStockItemInterfaceSchema),
    website_ids: Type.Optional(Type.Array(Type.Integer())),
  },
  {
    ref: 'catalog-data-product-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductInterface',
  },
)

export type CatalogDataProductExtensionInterface = Static<
  typeof CatalogDataProductExtensionInterfaceSchema
>

export const CatalogDataProductLinkExtensionInterfaceSchema = Type.Object(
  { qty: Type.Optional(Type.Number()) },
  {
    ref: 'catalog-data-product-link-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkInterface',
  },
)

export type CatalogDataProductLinkExtensionInterface = Static<
  typeof CatalogDataProductLinkExtensionInterfaceSchema
>

export const CatalogDataProductLinkInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(CatalogDataProductLinkExtensionInterfaceSchema),
    link_type: Type.String({ description: 'Link type' }),
    linked_product_sku: Type.String({ description: 'Linked product sku' }),
    linked_product_type: Type.String({ description: 'Linked product type (simple, virtual, etc)' }),
    position: Type.Integer({ description: 'Linked item position' }),
    sku: Type.String({ description: 'SKU' }),
  },
  { ref: 'catalog-data-product-link-interface', description: '' },
)

export type CatalogDataProductLinkInterface = Static<typeof CatalogDataProductLinkInterfaceSchema>

export const CatalogDataProductTierPriceExtensionInterfaceSchema = Type.Object(
  { percentage_value: Type.Optional(Type.Number()), website_id: Type.Optional(Type.Integer()) },
  {
    ref: 'catalog-data-product-tier-price-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTierPriceInterface',
  },
)

export type CatalogDataProductTierPriceExtensionInterface = Static<
  typeof CatalogDataProductTierPriceExtensionInterfaceSchema
>

export const CatalogDataProductTierPriceInterfaceSchema = Type.Object(
  {
    customer_group_id: Type.Integer({ description: 'Customer group id' }),
    extension_attributes: Type.Optional(CatalogDataProductTierPriceExtensionInterfaceSchema),
    qty: Type.Number({ description: 'Tier qty' }),
    value: Type.Number({ description: 'Price value' }),
  },
  { ref: 'catalog-data-product-tier-price-interface', description: '' },
)

export type CatalogDataProductTierPriceInterface = Static<
  typeof CatalogDataProductTierPriceInterfaceSchema
>

export const CatalogDataProductInterfaceSchema = Type.Object(
  {
    attribute_set_id: Type.Optional(Type.Integer({ description: 'Attribute set id' })),
    created_at: Type.Optional(Type.String({ description: 'Created date' })),
    custom_attributes: Type.Optional(
      Type.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    extension_attributes: Type.Optional(CatalogDataProductExtensionInterfaceSchema),
    id: Type.Optional(Type.Integer({ description: 'Id' })),
    media_gallery_entries: Type.Optional(
      Type.Array(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema, {
        description: 'Media gallery entries',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name' })),
    options: Type.Optional(
      Type.Array(CatalogDataProductCustomOptionInterfaceSchema, {
        description: 'List of product options',
      }),
    ),
    price: Type.Optional(Type.Number({ description: 'Price' })),
    product_links: Type.Optional(
      Type.Array(CatalogDataProductLinkInterfaceSchema, { description: 'Product links info' }),
    ),
    sku: Type.String({ description: 'Sku' }),
    status: Type.Optional(Type.Integer({ description: 'Status' })),
    tier_prices: Type.Optional(
      Type.Array(CatalogDataProductTierPriceInterfaceSchema, {
        description: 'List of product tier prices',
      }),
    ),
    type_id: Type.Optional(Type.String({ description: 'Type id' })),
    updated_at: Type.Optional(Type.String({ description: 'Updated date' })),
    visibility: Type.Optional(Type.Integer({ description: 'Visibility' })),
    weight: Type.Optional(Type.Number({ description: 'Weight' })),
  },
  { ref: 'catalog-data-product-interface', description: '' },
)

export type CatalogDataProductInterface = Static<typeof CatalogDataProductInterfaceSchema>

export const CatalogDataProductLinkAttributeExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-product-link-attribute-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkAttributeInterface',
  },
)

export type CatalogDataProductLinkAttributeExtensionInterface = Static<
  typeof CatalogDataProductLinkAttributeExtensionInterfaceSchema
>

export const CatalogDataProductLinkAttributeInterfaceSchema = Type.Object(
  {
    code: Type.String({ description: 'Attribute code' }),
    extension_attributes: Type.Optional(CatalogDataProductLinkAttributeExtensionInterfaceSchema),
    type: Type.String({ description: 'Attribute type' }),
  },
  { ref: 'catalog-data-product-link-attribute-interface', description: '' },
)

export type CatalogDataProductLinkAttributeInterface = Static<
  typeof CatalogDataProductLinkAttributeInterfaceSchema
>

export const CatalogDataProductLinkTypeExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-product-link-type-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkTypeInterface',
  },
)

export type CatalogDataProductLinkTypeExtensionInterface = Static<
  typeof CatalogDataProductLinkTypeExtensionInterfaceSchema
>

export const CatalogDataProductLinkTypeInterfaceSchema = Type.Object(
  {
    code: Type.Integer({ description: 'Link type code' }),
    extension_attributes: Type.Optional(CatalogDataProductLinkTypeExtensionInterfaceSchema),
    name: Type.String({ description: 'Link type name' }),
  },
  { ref: 'catalog-data-product-link-type-interface', description: '' },
)

export type CatalogDataProductLinkTypeInterface = Static<
  typeof CatalogDataProductLinkTypeInterfaceSchema
>

export const ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema =
  Type.Object(
    {},
    {
      ref: 'configurable-product-data-configurable-item-option-value-extension-interface',
      description:
        'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\ConfigurableItemOptionValueInterface',
    },
  )

export type ConfigurableProductDataConfigurableItemOptionValueExtensionInterface = Static<
  typeof ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema
>

export const ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(
      ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema,
    ),
    option_id: Type.String({ description: 'Option SKU' }),
    option_value: Type.Optional(Type.Integer({ description: 'Item id' })),
  },
  {
    ref: 'configurable-product-data-configurable-item-option-value-interface',
    description: 'Interface ConfigurableItemOptionValueInterface',
  },
)

export type ConfigurableProductDataConfigurableItemOptionValueInterface = Static<
  typeof ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema
>

export const DownloadableDataDownloadableOptionInterfaceSchema = Type.Object(
  {
    downloadable_links: Type.Array(Type.Integer(), {
      description: 'The list of downloadable links',
    }),
  },
  { ref: 'downloadable-data-downloadable-option-interface', description: 'Downloadable Option' },
)

export type DownloadableDataDownloadableOptionInterface = Static<
  typeof DownloadableDataDownloadableOptionInterfaceSchema
>

export const GiftCardDataGiftCardOptionExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'gift-card-data-gift-card-option-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftCardOptionInterface',
  },
)

export type GiftCardDataGiftCardOptionExtensionInterface = Static<
  typeof GiftCardDataGiftCardOptionExtensionInterfaceSchema
>

export const GiftCardDataGiftCardOptionInterfaceSchema = Type.Object(
  {
    custom_giftcard_amount: Type.Optional(
      Type.Number({ description: 'Gift card open amount value.' }),
    ),
    extension_attributes: Type.Optional(GiftCardDataGiftCardOptionExtensionInterfaceSchema),
    giftcard_amount: Type.String({ description: 'Gift card amount.' }),
    giftcard_message: Type.Optional(Type.String({ description: 'Giftcard message.' })),
    giftcard_recipient_email: Type.String({ description: 'Gift card recipient email.' }),
    giftcard_recipient_name: Type.String({ description: 'Gift card recipient name.' }),
    giftcard_sender_email: Type.String({ description: 'Gift card sender email.' }),
    giftcard_sender_name: Type.String({ description: 'Gift card sender name.' }),
  },
  {
    ref: 'gift-card-data-gift-card-option-interface',
    description: 'Interface GiftCardOptionInterface',
  },
)

export type GiftCardDataGiftCardOptionInterface = Static<
  typeof GiftCardDataGiftCardOptionInterfaceSchema
>

export const CatalogDataProductOptionExtensionInterfaceSchema = Type.Object(
  {
    bundle_options: Type.Optional(Type.Array(BundleDataBundleOptionInterfaceSchema)),
    configurable_item_options: Type.Optional(
      Type.Array(ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema),
    ),
    custom_options: Type.Optional(Type.Array(CatalogDataCustomOptionInterfaceSchema)),
    downloadable_option: Type.Optional(DownloadableDataDownloadableOptionInterfaceSchema),
    giftcard_item_option: Type.Optional(GiftCardDataGiftCardOptionInterfaceSchema),
  },
  {
    ref: 'catalog-data-product-option-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductOptionInterface',
  },
)

export type CatalogDataProductOptionExtensionInterface = Static<
  typeof CatalogDataProductOptionExtensionInterfaceSchema
>

export const CatalogDataProductOptionInterfaceSchema = Type.Object(
  { extension_attributes: Type.Optional(CatalogDataProductOptionExtensionInterfaceSchema) },
  { ref: 'catalog-data-product-option-interface', description: 'Product option interface' },
)

export type CatalogDataProductOptionInterface = Static<
  typeof CatalogDataProductOptionInterfaceSchema
>

export const CatalogDataProductRenderButtonExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-product-render-button-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ButtonInterface',
  },
)

export type CatalogDataProductRenderButtonExtensionInterface = Static<
  typeof CatalogDataProductRenderButtonExtensionInterfaceSchema
>

export const CatalogDataProductRenderButtonInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(CatalogDataProductRenderButtonExtensionInterfaceSchema),
    post_data: Type.String({ description: 'Post data' }),
    required_options: Type.Boolean({ description: 'Flag whether a product has options or not' }),
    url: Type.String({ description: 'Url, needed to add product to cart' }),
  },
  {
    ref: 'catalog-data-product-render-button-interface',
    description:
      'Button interface. This interface represents all manner of product buttons: add to cart, add to compare, etc... The buttons describes by this interface should have interaction with backend',
  },
)

export type CatalogDataProductRenderButtonInterface = Static<
  typeof CatalogDataProductRenderButtonInterfaceSchema
>

export const CatalogDataProductRenderExtensionInterfaceSchema = Type.Object(
  {
    review_html: Type.Optional(Type.String()),
    wishlist_button: Type.Optional(CatalogDataProductRenderButtonInterfaceSchema),
  },
  {
    ref: 'catalog-data-product-render-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRenderInterface',
  },
)

export type CatalogDataProductRenderExtensionInterface = Static<
  typeof CatalogDataProductRenderExtensionInterfaceSchema
>

export const CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-product-render-formatted-price-info-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\FormattedPriceInfoInterface',
  },
)

export type CatalogDataProductRenderFormattedPriceInfoExtensionInterface = Static<
  typeof CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema
>

export const CatalogDataProductRenderFormattedPriceInfoInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(
      CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema,
    ),
    final_price: Type.String({ description: 'Html with final price' }),
    max_price: Type.String({ description: 'Max price of a product' }),
    max_regular_price: Type.String({ description: 'Max regular price' }),
    minimal_price: Type.String({ description: 'The minimal price of the product or variation' }),
    minimal_regular_price: Type.String({ description: 'Minimal regular price' }),
    regular_price: Type.String({
      description:
        'Price - is price of product without discounts and special price with taxes and fixed product tax',
    }),
    special_price: Type.String({ description: 'Special price' }),
  },
  {
    ref: 'catalog-data-product-render-formatted-price-info-interface',
    description:
      'Formatted Price interface. Aggregate formatted html with price representations. E.g.: <span class="price">$9.00</span> Consider currency, rounding and html',
  },
)

export type CatalogDataProductRenderFormattedPriceInfoInterface = Static<
  typeof CatalogDataProductRenderFormattedPriceInfoInterfaceSchema
>

export const CatalogDataProductRenderImageExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-product-render-image-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ImageInterface',
  },
)

export type CatalogDataProductRenderImageExtensionInterface = Static<
  typeof CatalogDataProductRenderImageExtensionInterfaceSchema
>

export const CatalogDataProductRenderImageInterfaceSchema = Type.Object(
  {
    code: Type.String({ description: 'Image code' }),
    extension_attributes: Type.Optional(CatalogDataProductRenderImageExtensionInterfaceSchema),
    height: Type.Number({ description: 'Image height' }),
    label: Type.String({ description: 'Image label' }),
    resized_height: Type.Number({ description: 'Resize height' }),
    resized_width: Type.Number({ description: 'Resize width' }),
    url: Type.String({ description: 'Image url' }),
    width: Type.Number({ description: 'Image width in px' }),
  },
  {
    ref: 'catalog-data-product-render-image-interface',
    description:
      'Product Render image interface. Represents physical characteristics of image, that can be used in product listing or product view',
  },
)

export type CatalogDataProductRenderImageInterface = Static<
  typeof CatalogDataProductRenderImageInterfaceSchema
>

export const MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'msrp-data-product-render-msrp-price-info-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Msrp\\Api\\Data\\ProductRender\\MsrpPriceInfoInterface',
  },
)

export type MsrpDataProductRenderMsrpPriceInfoExtensionInterface = Static<
  typeof MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema
>

export const MsrpDataProductRenderMsrpPriceInfoInterfaceSchema = Type.Object(
  {
    explanation_message: Type.String(),
    extension_attributes: Type.Optional(MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema),
    is_applicable: Type.String(),
    is_shown_price_on_gesture: Type.String(),
    msrp_message: Type.String(),
    msrp_price: Type.String(),
  },
  { ref: 'msrp-data-product-render-msrp-price-info-interface', description: 'Price interface.' },
)

export type MsrpDataProductRenderMsrpPriceInfoInterface = Static<
  typeof MsrpDataProductRenderMsrpPriceInfoInterfaceSchema
>

export const WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'weee-data-product-render-weee-adjustment-attribute-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Weee\\Api\\Data\\ProductRender\\WeeeAdjustmentAttributeInterface',
  },
)

export type WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterface = Static<
  typeof WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema
>

export const WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema = Type.Object(
  {
    amount: Type.String({ description: 'Weee attribute amount' }),
    amount_excl_tax: Type.String({ description: 'Product amount exclude tax' }),
    attribute_code: Type.String({ description: 'Weee attribute code' }),
    extension_attributes: WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema,
    tax_amount: Type.String({
      description: 'Tax which is calculated to fixed product tax attribute',
    }),
    tax_amount_incl_tax: Type.String({ description: 'Tax amount of weee attribute' }),
  },
  {
    ref: 'weee-data-product-render-weee-adjustment-attribute-interface',
    description: 'List of all weee attributes, their amounts, etc.., that product has',
  },
)

export type WeeeDataProductRenderWeeeAdjustmentAttributeInterface = Static<
  typeof WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema
>

export const CatalogDataProductRenderPriceInfoInterfaceSchema = Type.Cyclic(
  {
    CatalogDataProductRenderPriceInfoExtensionInterfaceSchema: Type.Object(
      {
        msrp: Type.Optional(MsrpDataProductRenderMsrpPriceInfoInterfaceSchema),
        tax_adjustments: Type.Optional(
          Type.Ref('CatalogDataProductRenderPriceInfoInterfaceSchema'),
        ),
        weee_adjustment: Type.Optional(Type.String()),
        weee_attributes: Type.Optional(
          Type.Array(WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema),
        ),
      },
      {
        description:
          'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\PriceInfoInterface',
      },
    ),
    CatalogDataProductRenderPriceInfoInterfaceSchema: Type.Object(
      {
        extension_attributes: Type.Optional(
          Type.Ref('CatalogDataProductRenderPriceInfoExtensionInterfaceSchema'),
        ),
        final_price: Type.Number({ description: 'Final price' }),
        formatted_prices: CatalogDataProductRenderFormattedPriceInfoInterfaceSchema,
        max_price: Type.Number({ description: 'Max price of a product' }),
        max_regular_price: Type.Number({ description: 'Max regular price' }),
        minimal_price: Type.Number(),
        minimal_regular_price: Type.Number({ description: 'Minimal regular price' }),
        regular_price: Type.Number({ description: 'Regular price' }),
        special_price: Type.Number({ description: 'Special price' }),
      },
      { description: 'Price interface.' },
    ),
  },
  'CatalogDataProductRenderPriceInfoInterfaceSchema',
  { ref: 'catalog-data-product-render-price-info-interface' },
)

export type CatalogDataProductRenderPriceInfoInterface = Static<
  typeof CatalogDataProductRenderPriceInfoInterfaceSchema
>

export const CatalogDataProductRenderPriceInfoExtensionInterfaceSchema = Type.Cyclic(
  {
    CatalogDataProductRenderPriceInfoInterfaceSchema: Type.Object(
      {
        extension_attributes: Type.Optional(
          Type.Ref('CatalogDataProductRenderPriceInfoExtensionInterfaceSchema'),
        ),
        final_price: Type.Number({ description: 'Final price' }),
        formatted_prices: CatalogDataProductRenderFormattedPriceInfoInterfaceSchema,
        max_price: Type.Number({ description: 'Max price of a product' }),
        max_regular_price: Type.Number({ description: 'Max regular price' }),
        minimal_price: Type.Number(),
        minimal_regular_price: Type.Number({ description: 'Minimal regular price' }),
        regular_price: Type.Number({ description: 'Regular price' }),
        special_price: Type.Number({ description: 'Special price' }),
      },
      { description: 'Price interface.' },
    ),
    CatalogDataProductRenderPriceInfoExtensionInterfaceSchema: Type.Object(
      {
        msrp: Type.Optional(MsrpDataProductRenderMsrpPriceInfoInterfaceSchema),
        tax_adjustments: Type.Optional(
          Type.Ref('CatalogDataProductRenderPriceInfoInterfaceSchema'),
        ),
        weee_adjustment: Type.Optional(Type.String()),
        weee_attributes: Type.Optional(
          Type.Array(WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema),
        ),
      },
      {
        description:
          'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\PriceInfoInterface',
      },
    ),
  },
  'CatalogDataProductRenderPriceInfoExtensionInterfaceSchema',
  { ref: 'catalog-data-product-render-price-info-extension-interface' },
)

export type CatalogDataProductRenderPriceInfoExtensionInterface = Static<
  typeof CatalogDataProductRenderPriceInfoExtensionInterfaceSchema
>

export const CatalogDataProductRenderInterfaceSchema = Type.Object(
  {
    add_to_cart_button: CatalogDataProductRenderButtonInterfaceSchema,
    add_to_compare_button: CatalogDataProductRenderButtonInterfaceSchema,
    currency_code: Type.String({ description: 'Current or desired currency code to product' }),
    extension_attributes: CatalogDataProductRenderExtensionInterfaceSchema,
    id: Type.Integer({ description: 'Product identifier' }),
    images: Type.Array(CatalogDataProductRenderImageInterfaceSchema, {
      description: 'Enough information, that needed to render image on front',
    }),
    is_salable: Type.String({ description: 'Information about product saleability (In Stock)' }),
    name: Type.String({ description: 'Product name' }),
    price_info: CatalogDataProductRenderPriceInfoInterfaceSchema,
    store_id: Type.Integer({
      description: 'Information about current store id or requested store id',
    }),
    type: Type.String({ description: 'Product type. Such as bundle, grouped, simple, etc...' }),
    url: Type.String({ description: 'Product url' }),
  },
  {
    ref: 'catalog-data-product-render-interface',
    description:
      'Represents Data Object which holds enough information to render product This information is put into part as Add To Cart or Add to Compare Data or Price Data',
  },
)

export type CatalogDataProductRenderInterface = Static<
  typeof CatalogDataProductRenderInterfaceSchema
>

export const CatalogDataProductRenderSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(CatalogDataProductRenderInterfaceSchema, {
      description: 'List of products rendered information',
    }),
  },
  {
    ref: 'catalog-data-product-render-search-results-interface',
    description: 'Dto that holds render information about products',
  },
)

export type CatalogDataProductRenderSearchResultsInterface = Static<
  typeof CatalogDataProductRenderSearchResultsInterfaceSchema
>

export const CatalogDataProductSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(CatalogDataProductInterfaceSchema, { description: 'Attributes list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  { ref: 'catalog-data-product-search-results-interface', description: '' },
)

export type CatalogDataProductSearchResultsInterface = Static<
  typeof CatalogDataProductSearchResultsInterfaceSchema
>

export const CatalogDataProductTypeExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-product-type-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTypeInterface',
  },
)

export type CatalogDataProductTypeExtensionInterface = Static<
  typeof CatalogDataProductTypeExtensionInterfaceSchema
>

export const CatalogDataProductTypeInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(CatalogDataProductTypeExtensionInterfaceSchema),
    label: Type.String({ description: 'Product type label' }),
    name: Type.String({ description: 'Product type code' }),
  },
  { ref: 'catalog-data-product-type-interface', description: 'Product type details' },
)

export type CatalogDataProductTypeInterface = Static<typeof CatalogDataProductTypeInterfaceSchema>

export const CatalogDataProductWebsiteLinkInterfaceSchema = Type.Object(
  { sku: Type.String(), website_id: Type.Integer({ description: 'Website ids' }) },
  { ref: 'catalog-data-product-website-link-interface', description: '' },
)

export type CatalogDataProductWebsiteLinkInterface = Static<
  typeof CatalogDataProductWebsiteLinkInterfaceSchema
>

export const CatalogDataSpecialPriceExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-special-price-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\SpecialPriceInterface',
  },
)

export type CatalogDataSpecialPriceExtensionInterface = Static<
  typeof CatalogDataSpecialPriceExtensionInterfaceSchema
>

export const CatalogDataSpecialPriceInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(CatalogDataSpecialPriceExtensionInterfaceSchema),
    price: Type.Number({ description: 'Product special price value.' }),
    price_from: Type.String({ description: 'Start date for special price in Y-m-d H:i:s format.' }),
    price_to: Type.String({ description: 'End date for special price in Y-m-d H:i:s format.' }),
    sku: Type.String({ description: 'SKU of product, that contains special price value.' }),
    store_id: Type.Integer({ description: 'ID of store, that contains special price value.' }),
  },
  {
    ref: 'catalog-data-special-price-interface',
    description:
      'Product Special Price Interface is used to encapsulate data that can be processed by efficient price API.',
  },
)

export type CatalogDataSpecialPriceInterface = Static<typeof CatalogDataSpecialPriceInterfaceSchema>

export const CatalogDataTierPriceExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-data-tier-price-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\TierPriceInterface',
  },
)

export type CatalogDataTierPriceExtensionInterface = Static<
  typeof CatalogDataTierPriceExtensionInterfaceSchema
>

export const CatalogDataTierPriceInterfaceSchema = Type.Object(
  {
    customer_group: Type.String({ description: 'Customer group.' }),
    extension_attributes: Type.Optional(CatalogDataTierPriceExtensionInterfaceSchema),
    price: Type.Number({ description: 'Tier price.' }),
    price_type: Type.String({ description: 'Tier price type.' }),
    quantity: Type.Number({ description: 'Quantity.' }),
    sku: Type.String({ description: 'SKU.' }),
    website_id: Type.Integer({ description: 'Website id.' }),
  },
  { ref: 'catalog-data-tier-price-interface', description: 'Tier price interface.' },
)

export type CatalogDataTierPriceInterface = Static<typeof CatalogDataTierPriceInterfaceSchema>

export const FrameworkCriteriaInterfaceSchema = Type.Cyclic(
  {
    FrameworkCriteriaInterfaceSchema: Type.Object(
      {
        criteria_list: Type.Array(Type.Ref('FrameworkCriteriaInterfaceSchema'), {
          description: 'Criteria objects added to current Composite Criteria',
        }),
        filters: Type.Array(Type.String(), { description: 'List of filters' }),
        limit: Type.Array(Type.String(), { description: 'Limit' }),
        mapper_interface_name: Type.String({ description: 'Associated Mapper Interface name' }),
        orders: Type.Array(Type.String(), { description: 'Ordering criteria' }),
      },
      { description: 'Interface CriteriaInterface' },
    ),
  },
  'FrameworkCriteriaInterfaceSchema',
  { ref: 'framework-criteria-interface' },
)

export type FrameworkCriteriaInterface = Static<typeof FrameworkCriteriaInterfaceSchema>

export const CatalogInventoryStockItemCriteriaInterfaceSchema = Type.Object(
  {
    criteria_list: Type.Array(FrameworkCriteriaInterfaceSchema, {
      description: 'Criteria objects added to current Composite Criteria',
    }),
    filters: Type.Array(Type.String(), { description: 'List of filters' }),
    limit: Type.Array(Type.String(), { description: 'Limit' }),
    mapper_interface_name: Type.String({ description: 'Associated Mapper Interface name' }),
    orders: Type.Array(Type.String(), { description: 'Ordering criteria' }),
  },
  {
    ref: 'catalog-inventory-stock-item-criteria-interface',
    description: 'Interface StockItemCriteriaInterface',
  },
)

export type CatalogInventoryStockItemCriteriaInterface = Static<
  typeof CatalogInventoryStockItemCriteriaInterfaceSchema
>

export const CatalogInventoryDataStockItemCollectionInterfaceSchema = Type.Object(
  {
    items: Type.Array(CatalogInventoryDataStockItemInterfaceSchema, { description: 'Items' }),
    search_criteria: CatalogInventoryStockItemCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'catalog-inventory-data-stock-item-collection-interface',
    description: 'Interface StockItemCollectionInterface',
  },
)

export type CatalogInventoryDataStockItemCollectionInterface = Static<
  typeof CatalogInventoryDataStockItemCollectionInterfaceSchema
>

export const CatalogInventoryDataStockStatusExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'catalog-inventory-data-stock-status-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockStatusInterface',
  },
)

export type CatalogInventoryDataStockStatusExtensionInterface = Static<
  typeof CatalogInventoryDataStockStatusExtensionInterfaceSchema
>

export const CatalogInventoryDataStockStatusInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(CatalogInventoryDataStockStatusExtensionInterfaceSchema),
    product_id: Type.Integer(),
    qty: Type.Integer(),
    stock_id: Type.Integer(),
    stock_item: CatalogInventoryDataStockItemInterfaceSchema,
    stock_status: Type.Integer(),
  },
  {
    ref: 'catalog-inventory-data-stock-status-interface',
    description: 'Interface StockStatusInterface',
  },
)

export type CatalogInventoryDataStockStatusInterface = Static<
  typeof CatalogInventoryDataStockStatusInterfaceSchema
>

export const CheckoutAgreementsDataAgreementExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'checkout-agreements-data-agreement-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\CheckoutAgreements\\Api\\Data\\AgreementInterface',
  },
)

export type CheckoutAgreementsDataAgreementExtensionInterface = Static<
  typeof CheckoutAgreementsDataAgreementExtensionInterfaceSchema
>

export const CheckoutAgreementsDataAgreementInterfaceSchema = Type.Object(
  {
    agreement_id: Type.Integer({ description: 'Agreement ID.' }),
    checkbox_text: Type.String({ description: 'Agreement checkbox text.' }),
    content: Type.String({ description: 'Agreement content.' }),
    content_height: Type.Optional(
      Type.String({ description: 'Agreement content height. Otherwise, null.' }),
    ),
    extension_attributes: Type.Optional(CheckoutAgreementsDataAgreementExtensionInterfaceSchema),
    is_active: Type.Boolean({ description: 'Agreement status.' }),
    is_html: Type.Boolean({ description: '* true - HTML. * false - plain text.' }),
    mode: Type.Integer({ description: 'The agreement applied mode.' }),
    name: Type.String({ description: 'Agreement name.' }),
  },
  {
    ref: 'checkout-agreements-data-agreement-interface',
    description: 'Interface AgreementInterface',
  },
)

export type CheckoutAgreementsDataAgreementInterface = Static<
  typeof CheckoutAgreementsDataAgreementInterfaceSchema
>

export const CheckoutDataPaymentDetailsExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'checkout-data-payment-details-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\PaymentDetailsInterface',
  },
)

export type CheckoutDataPaymentDetailsExtensionInterface = Static<
  typeof CheckoutDataPaymentDetailsExtensionInterfaceSchema
>

export const QuoteDataPaymentMethodInterfaceSchema = Type.Object(
  {
    code: Type.String({ description: 'Payment method code' }),
    title: Type.String({ description: 'Payment method title' }),
  },
  { ref: 'quote-data-payment-method-interface', description: 'Interface PaymentMethodInterface' },
)

export type QuoteDataPaymentMethodInterface = Static<typeof QuoteDataPaymentMethodInterfaceSchema>

export const NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema = Type.Object(
  {
    base_cost_total: Type.Number({ description: 'Total cost for quote in base currency.' }),
    base_original_price_incl_tax: Type.Number({
      description: 'Original price with included tax for quote in base currency.',
    }),
    base_original_tax: Type.Number({
      description: 'Original tax amount for quote in base currency.',
    }),
    base_original_total: Type.Number({ description: 'Original quote total in base currency.' }),
    base_to_quote_rate: Type.Number({ description: 'Base currency to quote currency rate.' }),
    cost_total: Type.Number({ description: 'Total cost for quote.' }),
    created_at: Type.String({ description: 'The cart creation date and time.' }),
    customer_group: Type.Integer({ description: 'Customer group id.' }),
    items_count: Type.Integer({
      description: 'The number of different items or products in the cart.',
    }),
    negotiated_price_type: Type.Integer({ description: 'Negotiable quote type.' }),
    negotiated_price_value: Type.Number({ description: 'Negotiable price value for quote.' }),
    original_price_incl_tax: Type.Number({
      description: 'Original price with included tax for quote.',
    }),
    original_tax: Type.Number({ description: 'Original tax amount for quote.' }),
    original_total: Type.Number({ description: 'Original quote total.' }),
    quote_status: Type.String({ description: 'Negotiable quote status.' }),
    updated_at: Type.String({ description: 'The cart last update date and time.' }),
  },
  {
    ref: 'negotiable-quote-data-negotiable-quote-totals-interface',
    description: 'Extension attribute for quote totals model.',
  },
)

export type NegotiableQuoteDataNegotiableQuoteTotalsInterface = Static<
  typeof NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema
>

export const QuoteDataTotalsExtensionInterfaceSchema = Type.Object(
  {
    base_customer_balance_amount: Type.Optional(Type.Number()),
    base_reward_currency_amount: Type.Optional(Type.Number()),
    coupon_label: Type.Optional(Type.String()),
    customer_balance_amount: Type.Optional(Type.Number()),
    negotiable_quote_totals: Type.Optional(NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema),
    reward_currency_amount: Type.Optional(Type.Number()),
    reward_points_balance: Type.Optional(Type.Number()),
  },
  {
    ref: 'quote-data-totals-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsInterface',
  },
)

export type QuoteDataTotalsExtensionInterface = Static<
  typeof QuoteDataTotalsExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'negotiable-quote-data-negotiable-quote-item-totals-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemTotalsInterface',
  },
)

export type NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterface = Static<
  typeof NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema = Type.Object(
  {
    base_cart_price: Type.Number({ description: 'Cart price for quote item in base currency.' }),
    base_cart_price_incl_tax: Type.Number({
      description: 'Cart price with included tax for quote item in base currency.',
    }),
    base_cart_tax: Type.Number({
      description: 'Tax from catalog price for quote item in base currency.',
    }),
    base_catalog_price: Type.Number({
      description: 'Catalog price for quote item in base currency.',
    }),
    base_catalog_price_incl_tax: Type.Number({
      description: 'Catalog price with included tax for quote item in base currency.',
    }),
    cart_price: Type.Number({ description: 'Cart price for quote item.' }),
    cart_price_incl_tax: Type.Number({
      description: 'Cart price with included tax for quote item.',
    }),
    cart_tax: Type.Number({ description: 'Tax from catalog price for quote item.' }),
    catalog_price: Type.Number({ description: 'Catalog price for quote item.' }),
    catalog_price_incl_tax: Type.Number({
      description: 'Catalog price with included tax for quote item.',
    }),
    cost: Type.Number({ description: 'Cost for quote item.' }),
    extension_attributes: Type.Optional(
      NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema,
    ),
  },
  {
    ref: 'negotiable-quote-data-negotiable-quote-item-totals-interface',
    description: 'Extension attribute for quote item totals model.',
  },
)

export type NegotiableQuoteDataNegotiableQuoteItemTotalsInterface = Static<
  typeof NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema
>

export const QuoteDataTotalsItemExtensionInterfaceSchema = Type.Object(
  {
    negotiable_quote_item_totals: Type.Optional(
      NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema,
    ),
  },
  {
    ref: 'quote-data-totals-item-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsItemInterface',
  },
)

export type QuoteDataTotalsItemExtensionInterface = Static<
  typeof QuoteDataTotalsItemExtensionInterfaceSchema
>

export const QuoteDataTotalsItemInterfaceSchema = Type.Object(
  {
    base_discount_amount: Type.Optional(
      Type.Number({ description: 'Discount amount in base currency. Otherwise, null.' }),
    ),
    base_price: Type.Number({ description: 'Item price in base currency.' }),
    base_price_incl_tax: Type.Optional(
      Type.Number({ description: 'Price including tax in base currency. Otherwise, null.' }),
    ),
    base_row_total: Type.Number({ description: 'Row total in base currency.' }),
    base_row_total_incl_tax: Type.Optional(
      Type.Number({ description: 'Row total including tax in base currency. Otherwise, null.' }),
    ),
    base_tax_amount: Type.Optional(
      Type.Number({ description: 'Tax amount in base currency. Otherwise, null.' }),
    ),
    discount_amount: Type.Optional(
      Type.Number({ description: 'Discount amount in quote currency. Otherwise, null.' }),
    ),
    discount_percent: Type.Optional(
      Type.Number({ description: 'Discount percent. Otherwise, null.' }),
    ),
    extension_attributes: Type.Optional(QuoteDataTotalsItemExtensionInterfaceSchema),
    item_id: Type.Integer({ description: 'Item id' }),
    name: Type.Optional(Type.String({ description: 'Product name. Otherwise, null.' })),
    options: Type.String({ description: 'Item price in quote currency.' }),
    price: Type.Number({ description: 'Item price in quote currency.' }),
    price_incl_tax: Type.Optional(
      Type.Number({ description: 'Price including tax in quote currency. Otherwise, null.' }),
    ),
    qty: Type.Number({ description: 'Item quantity.' }),
    row_total: Type.Number({ description: 'Row total in quote currency.' }),
    row_total_incl_tax: Type.Optional(
      Type.Number({ description: 'Row total including tax in quote currency. Otherwise, null.' }),
    ),
    row_total_with_discount: Type.Optional(
      Type.Number({ description: 'Row total with discount in quote currency. Otherwise, null.' }),
    ),
    tax_amount: Type.Optional(
      Type.Number({ description: 'Tax amount in quote currency. Otherwise, null.' }),
    ),
    tax_percent: Type.Optional(Type.Number({ description: 'Tax percent. Otherwise, null.' })),
    weee_tax_applied: Type.String({ description: 'Item weee tax applied in quote currency.' }),
    weee_tax_applied_amount: Type.Number({
      description: 'Item weee tax applied amount in quote currency.',
    }),
  },
  { ref: 'quote-data-totals-item-interface', description: 'Interface TotalsItemInterface' },
)

export type QuoteDataTotalsItemInterface = Static<typeof QuoteDataTotalsItemInterfaceSchema>

export const TaxDataGrandTotalRatesInterfaceSchema = Type.Object(
  {
    percent: Type.String({ description: 'Tax percentage value' }),
    title: Type.String({ description: 'Rate title' }),
  },
  {
    ref: 'tax-data-grand-total-rates-interface',
    description: 'Interface GrandTotalRatesInterface',
  },
)

export type TaxDataGrandTotalRatesInterface = Static<typeof TaxDataGrandTotalRatesInterfaceSchema>

export const TaxDataGrandTotalDetailsInterfaceSchema = Type.Object(
  {
    amount: Type.Number({ description: 'Tax amount value' }),
    group_id: Type.Integer({ description: 'Group identifier' }),
    rates: Type.Array(TaxDataGrandTotalRatesInterfaceSchema, { description: 'Tax rates info' }),
  },
  {
    ref: 'tax-data-grand-total-details-interface',
    description: 'Interface GrandTotalDetailsInterface',
  },
)

export type TaxDataGrandTotalDetailsInterface = Static<
  typeof TaxDataGrandTotalDetailsInterfaceSchema
>

export const QuoteDataTotalSegmentExtensionInterfaceSchema = Type.Object(
  {
    gift_cards: Type.Optional(Type.String()),
    gw_add_card: Type.Optional(Type.String()),
    gw_allow_gift_receipt: Type.Optional(Type.String()),
    gw_base_price: Type.Optional(Type.String()),
    gw_base_price_incl_tax: Type.Optional(Type.String()),
    gw_base_tax_amount: Type.Optional(Type.String()),
    gw_card_base_price: Type.Optional(Type.String()),
    gw_card_base_price_incl_tax: Type.Optional(Type.String()),
    gw_card_base_tax_amount: Type.Optional(Type.String()),
    gw_card_price: Type.Optional(Type.String()),
    gw_card_price_incl_tax: Type.Optional(Type.String()),
    gw_card_tax_amount: Type.Optional(Type.String()),
    gw_item_ids: Type.Optional(Type.Array(Type.String())),
    gw_items_base_price: Type.Optional(Type.String()),
    gw_items_base_price_incl_tax: Type.Optional(Type.String()),
    gw_items_base_tax_amount: Type.Optional(Type.String()),
    gw_items_price: Type.Optional(Type.String()),
    gw_items_price_incl_tax: Type.Optional(Type.String()),
    gw_items_tax_amount: Type.Optional(Type.String()),
    gw_order_id: Type.Optional(Type.String()),
    gw_price: Type.Optional(Type.String()),
    gw_price_incl_tax: Type.Optional(Type.String()),
    gw_tax_amount: Type.Optional(Type.String()),
    tax_grandtotal_details: Type.Optional(Type.Array(TaxDataGrandTotalDetailsInterfaceSchema)),
    vertex_tax_calculation_messages: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'quote-data-total-segment-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalSegmentInterface',
  },
)

export type QuoteDataTotalSegmentExtensionInterface = Static<
  typeof QuoteDataTotalSegmentExtensionInterfaceSchema
>

export const QuoteDataTotalSegmentInterfaceSchema = Type.Object(
  {
    area: Type.Optional(Type.String({ description: 'Display area code.' })),
    code: Type.String({ description: 'Code' }),
    extension_attributes: Type.Optional(QuoteDataTotalSegmentExtensionInterfaceSchema),
    title: Type.Optional(Type.String({ description: 'Total title' })),
    value: Type.Number({ description: 'Total value' }),
  },
  { ref: 'quote-data-total-segment-interface', description: 'Interface TotalsInterface' },
)

export type QuoteDataTotalSegmentInterface = Static<typeof QuoteDataTotalSegmentInterfaceSchema>

export const QuoteDataTotalsInterfaceSchema = Type.Object(
  {
    base_currency_code: Type.Optional(Type.String({ description: 'Base currency code' })),
    base_discount_amount: Type.Optional(
      Type.Number({ description: 'Discount amount in base currency' }),
    ),
    base_grand_total: Type.Optional(Type.Number({ description: 'Grand total in base currency' })),
    base_shipping_amount: Type.Optional(
      Type.Number({ description: 'Shipping amount in base currency' }),
    ),
    base_shipping_discount_amount: Type.Optional(
      Type.Number({ description: 'Shipping discount amount in base currency' }),
    ),
    base_shipping_incl_tax: Type.Optional(
      Type.Number({ description: 'Shipping including tax in base currency' }),
    ),
    base_shipping_tax_amount: Type.Optional(
      Type.Number({ description: 'Shipping tax amount in base currency' }),
    ),
    base_subtotal: Type.Optional(Type.Number({ description: 'Subtotal in base currency' })),
    base_subtotal_incl_tax: Type.Optional(
      Type.Number({ description: 'Subtotal including tax in base currency' }),
    ),
    base_subtotal_with_discount: Type.Optional(
      Type.Number({ description: 'Subtotal in base currency with applied discount' }),
    ),
    base_tax_amount: Type.Optional(Type.Number({ description: 'Tax amount in base currency' })),
    coupon_code: Type.Optional(Type.String({ description: 'Applied coupon code' })),
    discount_amount: Type.Optional(
      Type.Number({ description: 'Discount amount in quote currency' }),
    ),
    extension_attributes: Type.Optional(QuoteDataTotalsExtensionInterfaceSchema),
    grand_total: Type.Optional(Type.Number({ description: 'Grand total in quote currency' })),
    items: Type.Optional(
      Type.Array(QuoteDataTotalsItemInterfaceSchema, { description: 'Totals by items' }),
    ),
    items_qty: Type.Optional(Type.Integer({ description: 'Items qty' })),
    quote_currency_code: Type.Optional(Type.String({ description: 'Quote currency code' })),
    shipping_amount: Type.Optional(
      Type.Number({ description: 'Shipping amount in quote currency' }),
    ),
    shipping_discount_amount: Type.Optional(
      Type.Number({ description: 'Shipping discount amount in quote currency' }),
    ),
    shipping_incl_tax: Type.Optional(
      Type.Number({ description: 'Shipping including tax in quote currency' }),
    ),
    shipping_tax_amount: Type.Optional(
      Type.Number({ description: 'Shipping tax amount in quote currency' }),
    ),
    subtotal: Type.Optional(Type.Number({ description: 'Subtotal in quote currency' })),
    subtotal_incl_tax: Type.Optional(
      Type.Number({ description: 'Subtotal including tax in quote currency' }),
    ),
    subtotal_with_discount: Type.Optional(
      Type.Number({ description: 'Subtotal in quote currency with applied discount' }),
    ),
    tax_amount: Type.Optional(Type.Number({ description: 'Tax amount in quote currency' })),
    total_segments: Type.Array(QuoteDataTotalSegmentInterfaceSchema, {
      description: 'Dynamically calculated totals',
    }),
    weee_tax_applied_amount: Type.Number({
      description: 'Item weee tax applied amount in quote currency.',
    }),
  },
  { ref: 'quote-data-totals-interface', description: 'Interface TotalsInterface' },
)

export type QuoteDataTotalsInterface = Static<typeof QuoteDataTotalsInterfaceSchema>

export const CheckoutDataPaymentDetailsInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(CheckoutDataPaymentDetailsExtensionInterfaceSchema),
    payment_methods: Type.Array(QuoteDataPaymentMethodInterfaceSchema),
    totals: QuoteDataTotalsInterfaceSchema,
  },
  {
    ref: 'checkout-data-payment-details-interface',
    description: 'Interface PaymentDetailsInterface',
  },
)

export type CheckoutDataPaymentDetailsInterface = Static<
  typeof CheckoutDataPaymentDetailsInterfaceSchema
>

export const CheckoutDataShippingInformationExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'checkout-data-shipping-information-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\ShippingInformationInterface',
  },
)

export type CheckoutDataShippingInformationExtensionInterface = Static<
  typeof CheckoutDataShippingInformationExtensionInterfaceSchema
>

export const QuoteDataAddressExtensionInterfaceSchema = Type.Object(
  {
    checkout_fields: Type.Optional(Type.Array(FrameworkAttributeInterfaceSchema)),
    gift_registry_id: Type.Optional(Type.Integer()),
  },
  {
    ref: 'quote-data-address-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\AddressInterface',
  },
)

export type QuoteDataAddressExtensionInterface = Static<
  typeof QuoteDataAddressExtensionInterfaceSchema
>

export const QuoteDataAddressInterfaceSchema = Type.Object(
  {
    city: Type.String({ description: 'City name' }),
    company: Type.Optional(Type.String({ description: 'Company' })),
    country_id: Type.String({ description: 'Country id' }),
    custom_attributes: Type.Optional(
      Type.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    customer_address_id: Type.Optional(Type.Integer({ description: 'Customer address id' })),
    customer_id: Type.Optional(Type.Integer({ description: 'Customer id' })),
    email: Type.String({ description: 'Billing/shipping email' }),
    extension_attributes: Type.Optional(QuoteDataAddressExtensionInterfaceSchema),
    fax: Type.Optional(Type.String({ description: 'Fax number' })),
    firstname: Type.String({ description: 'First name' }),
    id: Type.Optional(Type.Integer({ description: 'Id' })),
    lastname: Type.String({ description: 'Last name' }),
    middlename: Type.Optional(Type.String({ description: 'Middle name' })),
    postcode: Type.String({ description: 'Postcode' }),
    prefix: Type.Optional(Type.String({ description: 'Prefix' })),
    region: Type.String({ description: 'Region name' }),
    region_code: Type.String({ description: 'Region code' }),
    region_id: Type.Integer({ description: 'Region id' }),
    same_as_billing: Type.Optional(Type.Integer({ description: 'Same as billing flag' })),
    save_in_address_book: Type.Optional(Type.Integer({ description: 'Save in address book flag' })),
    street: Type.Array(Type.String(), { description: 'Street' }),
    suffix: Type.Optional(Type.String({ description: 'Suffix' })),
    telephone: Type.String({ description: 'Telephone number' }),
    vat_id: Type.Optional(Type.String({ description: 'Vat id' })),
  },
  { ref: 'quote-data-address-interface', description: 'Interface AddressInterface' },
)

export type QuoteDataAddressInterface = Static<typeof QuoteDataAddressInterfaceSchema>

export const CheckoutDataShippingInformationInterfaceSchema = Type.Object(
  {
    billing_address: Type.Optional(QuoteDataAddressInterfaceSchema),
    custom_attributes: Type.Optional(
      Type.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    extension_attributes: Type.Optional(CheckoutDataShippingInformationExtensionInterfaceSchema),
    shipping_address: QuoteDataAddressInterfaceSchema,
    shipping_carrier_code: Type.String({ description: 'Carrier code' }),
    shipping_method_code: Type.String({ description: 'Shipping method code' }),
  },
  {
    ref: 'checkout-data-shipping-information-interface',
    description: 'Interface ShippingInformationInterface',
  },
)

export type CheckoutDataShippingInformationInterface = Static<
  typeof CheckoutDataShippingInformationInterfaceSchema
>

export const CheckoutDataTotalsInformationExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'checkout-data-totals-information-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\TotalsInformationInterface',
  },
)

export type CheckoutDataTotalsInformationExtensionInterface = Static<
  typeof CheckoutDataTotalsInformationExtensionInterfaceSchema
>

export const CheckoutDataTotalsInformationInterfaceSchema = Type.Object(
  {
    address: QuoteDataAddressInterfaceSchema,
    custom_attributes: Type.Optional(
      Type.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    extension_attributes: Type.Optional(CheckoutDataTotalsInformationExtensionInterfaceSchema),
    shipping_carrier_code: Type.Optional(Type.String({ description: 'Carrier code' })),
    shipping_method_code: Type.Optional(Type.String({ description: 'Shipping method code' })),
  },
  {
    ref: 'checkout-data-totals-information-interface',
    description: 'Interface TotalsInformationInterface',
  },
)

export type CheckoutDataTotalsInformationInterface = Static<
  typeof CheckoutDataTotalsInformationInterfaceSchema
>

export const CmsDataBlockInterfaceSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Active' })),
    content: Type.Optional(Type.String({ description: 'Content' })),
    creation_time: Type.Optional(Type.String({ description: 'Creation time' })),
    id: Type.Optional(Type.Integer({ description: 'ID' })),
    identifier: Type.String({ description: 'Identifier' }),
    title: Type.Optional(Type.String({ description: 'Title' })),
    update_time: Type.Optional(Type.String({ description: 'Update time' })),
  },
  { ref: 'cms-data-block-interface', description: 'CMS block interface.' },
)

export type CmsDataBlockInterface = Static<typeof CmsDataBlockInterfaceSchema>

export const CmsDataBlockSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(CmsDataBlockInterfaceSchema, { description: 'Blocks list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'cms-data-block-search-results-interface',
    description: 'Interface for cms block search results.',
  },
)

export type CmsDataBlockSearchResultsInterface = Static<
  typeof CmsDataBlockSearchResultsInterfaceSchema
>

export const CmsDataPageInterfaceSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Active' })),
    content: Type.Optional(Type.String({ description: 'Content' })),
    content_heading: Type.Optional(Type.String({ description: 'Content heading' })),
    creation_time: Type.Optional(Type.String({ description: 'Creation time' })),
    custom_layout_update_xml: Type.Optional(
      Type.String({ description: 'Custom layout update xml' }),
    ),
    custom_root_template: Type.Optional(Type.String({ description: 'Custom root template' })),
    custom_theme: Type.Optional(Type.String({ description: 'Custom theme' })),
    custom_theme_from: Type.Optional(Type.String({ description: 'Custom theme from' })),
    custom_theme_to: Type.Optional(Type.String({ description: 'Custom theme to' })),
    id: Type.Optional(Type.Integer({ description: 'ID' })),
    identifier: Type.String({ description: 'Identifier' }),
    layout_update_xml: Type.Optional(Type.String({ description: 'Layout update xml' })),
    meta_description: Type.Optional(Type.String({ description: 'Meta description' })),
    meta_keywords: Type.Optional(Type.String({ description: 'Meta keywords' })),
    meta_title: Type.Optional(Type.String({ description: 'Meta title' })),
    page_layout: Type.Optional(Type.String({ description: 'Page layout' })),
    sort_order: Type.Optional(Type.String({ description: 'Sort order' })),
    title: Type.Optional(Type.String({ description: 'Title' })),
    update_time: Type.Optional(Type.String({ description: 'Update time' })),
  },
  { ref: 'cms-data-page-interface', description: 'CMS page interface.' },
)

export type CmsDataPageInterface = Static<typeof CmsDataPageInterfaceSchema>

export const CmsDataPageSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(CmsDataPageInterfaceSchema, { description: 'Pages list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'cms-data-page-search-results-interface',
    description: 'Interface for cms page search results.',
  },
)

export type CmsDataPageSearchResultsInterface = Static<
  typeof CmsDataPageSearchResultsInterfaceSchema
>

export const CompanyCreditDataCreditBalanceOptionsInterfaceSchema = Type.Object(
  {
    currency_base: Type.String({ description: 'Currency base.' }),
    currency_display: Type.String({ description: 'Currency display.' }),
    order_increment: Type.String({ description: 'Order increment.' }),
    purchase_order: Type.String({ description: 'Purchase order number.' }),
  },
  {
    ref: 'company-credit-data-credit-balance-options-interface',
    description: 'Credit balance data transfer object interface.',
  },
)

export type CompanyCreditDataCreditBalanceOptionsInterface = Static<
  typeof CompanyCreditDataCreditBalanceOptionsInterfaceSchema
>

export const CompanyCreditDataCreditDataInterfaceSchema = Type.Object(
  {
    available_limit: Type.Optional(Type.Number({ description: 'Available Limit.' })),
    balance: Type.Optional(Type.Number({ description: 'Balance.' })),
    company_id: Type.Optional(Type.Integer({ description: 'Company id.' })),
    credit_limit: Type.Optional(Type.Number({ description: 'Credit Limit.' })),
    currency_code: Type.Optional(Type.String({ description: 'Currency Code.' })),
    exceed_limit: Type.Boolean({ description: 'Exceed Limit.' }),
    id: Type.Optional(Type.Integer({ description: 'ID.' })),
  },
  { ref: 'company-credit-data-credit-data-interface', description: 'Credit Data interface.' },
)

export type CompanyCreditDataCreditDataInterface = Static<
  typeof CompanyCreditDataCreditDataInterfaceSchema
>

export const CompanyCreditDataCreditLimitExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'company-credit-data-credit-limit-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\CompanyCredit\\Api\\Data\\CreditLimitInterface',
  },
)

export type CompanyCreditDataCreditLimitExtensionInterface = Static<
  typeof CompanyCreditDataCreditLimitExtensionInterfaceSchema
>

export const CompanyCreditDataCreditLimitInterfaceSchema = Type.Object(
  {
    available_limit: Type.Optional(Type.Number({ description: 'Available Limit.' })),
    balance: Type.Optional(Type.Number({ description: 'Balance.' })),
    company_id: Type.Optional(Type.Integer({ description: 'Company id.' })),
    credit_comment: Type.Optional(
      Type.String({ description: 'Credit comment for company credit history.' }),
    ),
    credit_limit: Type.Optional(Type.Number({ description: 'Credit Limit.' })),
    currency_code: Type.Optional(Type.String({ description: 'Currency Code.' })),
    exceed_limit: Type.Boolean({ description: 'Exceed Limit.' }),
    extension_attributes: Type.Optional(CompanyCreditDataCreditLimitExtensionInterfaceSchema),
    id: Type.Optional(Type.Integer({ description: 'ID.' })),
  },
  {
    ref: 'company-credit-data-credit-limit-interface',
    description: 'Credit Limit data transfer object interface.',
  },
)

export type CompanyCreditDataCreditLimitInterface = Static<
  typeof CompanyCreditDataCreditLimitInterfaceSchema
>

export const CompanyCreditDataCreditLimitSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(CompanyCreditDataCreditDataInterfaceSchema, {
      description: 'Credit Limit list.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'company-credit-data-credit-limit-search-results-interface',
    description: 'Interface for Credit Limit search results.',
  },
)

export type CompanyCreditDataCreditLimitSearchResultsInterface = Static<
  typeof CompanyCreditDataCreditLimitSearchResultsInterfaceSchema
>

export const CompanyCreditDataHistoryDataInterfaceSchema = Type.Object(
  {
    amount: Type.Number({ description: 'Amount.' }),
    available_limit: Type.Optional(Type.Number({ description: 'Available limit.' })),
    balance: Type.Number({ description: 'Outstanding balance.' }),
    comment: Type.Optional(Type.String({ description: 'Comment.' })),
    company_credit_id: Type.Optional(Type.Integer({ description: 'Company credit id.' })),
    credit_limit: Type.Number({ description: 'Credit limit.' }),
    currency_credit: Type.Optional(Type.String({ description: 'Currency code of credit.' })),
    currency_operation: Type.Optional(Type.String({ description: 'Currency code of operation.' })),
    datetime: Type.Optional(Type.String({ description: 'Operation datetime.' })),
    id: Type.Optional(Type.Integer({ description: 'ID.' })),
    purchase_order: Type.Optional(Type.String({ description: 'Purchase Order number.' })),
    rate: Type.Number({ description: 'Currency rate between credit and operation currencies.' }),
    rate_credit: Type.Optional(
      Type.Number({ description: 'Rate between credit and base currencies.' }),
    ),
    type: Type.Optional(Type.Integer({ description: 'Type of operation.' })),
    user_id: Type.Optional(Type.Integer({ description: 'User Id.' })),
    user_type: Type.Optional(
      Type.Integer({ description: 'User type: integration, admin, customer.' }),
    ),
  },
  {
    ref: 'company-credit-data-history-data-interface',
    description: 'History data transfer object interface.',
  },
)

export type CompanyCreditDataHistoryDataInterface = Static<
  typeof CompanyCreditDataHistoryDataInterfaceSchema
>

export const CompanyCreditDataHistorySearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(CompanyCreditDataHistoryDataInterfaceSchema, {
      description: 'History list.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'company-credit-data-history-search-results-interface',
    description: 'Interface for History search results.',
  },
)

export type CompanyCreditDataHistorySearchResultsInterface = Static<
  typeof CompanyCreditDataHistorySearchResultsInterfaceSchema
>

export const CompanyDataCompanyCustomerExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'company-data-company-customer-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyCustomerInterface',
  },
)

export type CompanyDataCompanyCustomerExtensionInterface = Static<
  typeof CompanyDataCompanyCustomerExtensionInterfaceSchema
>

export const CompanyDataCompanyCustomerInterfaceSchema = Type.Object(
  {
    company_id: Type.Optional(Type.Integer({ description: 'Company ID.' })),
    customer_id: Type.Optional(Type.Integer({ description: 'Customer ID.' })),
    extension_attributes: Type.Optional(CompanyDataCompanyCustomerExtensionInterfaceSchema),
    job_title: Type.Optional(Type.String({ description: 'Get job title.' })),
    status: Type.Optional(Type.Integer({ description: 'Customer status.' })),
    telephone: Type.Optional(Type.String({ description: 'Get telephone.' })),
  },
  {
    ref: 'company-data-company-customer-interface',
    description: 'Extended customer custom attributes interface.',
  },
)

export type CompanyDataCompanyCustomerInterface = Static<
  typeof CompanyDataCompanyCustomerInterfaceSchema
>

export const NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'negotiable-quote-data-company-quote-config-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CompanyQuoteConfigInterface',
  },
)

export type NegotiableQuoteDataCompanyQuoteConfigExtensionInterface = Static<
  typeof NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema
>

export const NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema = Type.Object(
  {
    company_id: Type.Optional(Type.String({ description: 'Company id' })),
    extension_attributes: Type.Optional(
      NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema,
    ),
    is_quote_enabled: Type.Boolean({ description: 'Quote enabled for company' }),
  },
  {
    ref: 'negotiable-quote-data-company-quote-config-interface',
    description: 'Interface CompanyQuoteConfigInterface',
  },
)

export type NegotiableQuoteDataCompanyQuoteConfigInterface = Static<
  typeof NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema
>

export const CompanyDataCompanyExtensionInterfaceSchema = Type.Object(
  {
    applicable_payment_method: Type.Optional(Type.Integer()),
    available_payment_methods: Type.Optional(Type.String()),
    quote_config: Type.Optional(NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema),
    use_config_settings: Type.Optional(Type.Integer()),
  },
  {
    ref: 'company-data-company-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyInterface',
  },
)

export type CompanyDataCompanyExtensionInterface = Static<
  typeof CompanyDataCompanyExtensionInterfaceSchema
>

export const CompanyDataCompanyInterfaceSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'City.' })),
    comment: Type.Optional(Type.String({ description: 'Comment.' })),
    company_email: Type.Optional(Type.String({ description: 'Company email.' })),
    company_name: Type.Optional(Type.String({ description: 'Company name.' })),
    country_id: Type.Optional(Type.String({ description: 'Country.' })),
    customer_group_id: Type.Integer({ description: 'Customer Group Id.' }),
    extension_attributes: Type.Optional(CompanyDataCompanyExtensionInterfaceSchema),
    id: Type.Optional(Type.Integer({ description: 'Id.' })),
    legal_name: Type.Optional(Type.String({ description: 'Legal name.' })),
    postcode: Type.Optional(Type.String({ description: 'Postcode.' })),
    region: Type.Optional(Type.String({ description: 'Region.' })),
    region_id: Type.Optional(Type.String({ description: 'Region Id.' })),
    reject_reason: Type.String({ description: 'Reject Reason.' }),
    rejected_at: Type.String({ description: 'Rejected at time.' }),
    reseller_id: Type.Optional(Type.String({ description: 'Reseller Id.' })),
    sales_representative_id: Type.Integer({ description: 'Sales Representative Id.' }),
    status: Type.Optional(Type.Integer({ description: 'Status.' })),
    street: Type.Array(Type.String(), { description: 'Street.' }),
    super_user_id: Type.Integer({ description: 'Company admin customer id.' }),
    telephone: Type.Optional(Type.String({ description: 'Telephone.' })),
    vat_tax_id: Type.Optional(Type.String({ description: 'Vat tax id.' })),
  },
  { ref: 'company-data-company-interface', description: 'Interface for Company entity.' },
)

export type CompanyDataCompanyInterface = Static<typeof CompanyDataCompanyInterfaceSchema>

export const CompanyDataCompanyOrderExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'company-data-company-order-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyOrderInterface',
  },
)

export type CompanyDataCompanyOrderExtensionInterface = Static<
  typeof CompanyDataCompanyOrderExtensionInterfaceSchema
>

export const CompanyDataCompanyOrderInterfaceSchema = Type.Object(
  {
    company_id: Type.Optional(Type.Integer({ description: 'Company ID.' })),
    company_name: Type.Optional(Type.String({ description: 'Company name.' })),
    extension_attributes: Type.Optional(CompanyDataCompanyOrderExtensionInterfaceSchema),
    order_id: Type.Optional(Type.Integer({ description: 'Order ID.' })),
  },
  {
    ref: 'company-data-company-order-interface',
    description:
      'Order company extension attributes interface. Adds new company attributes to orders.',
  },
)

export type CompanyDataCompanyOrderInterface = Static<typeof CompanyDataCompanyOrderInterfaceSchema>

export const CompanyDataCompanySearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(CompanyDataCompanyInterfaceSchema, { description: 'Companies list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'company-data-company-search-results-interface',
    description: 'Interface for company search results',
  },
)

export type CompanyDataCompanySearchResultsInterface = Static<
  typeof CompanyDataCompanySearchResultsInterfaceSchema
>

export const CompanyDataHierarchyExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'company-data-hierarchy-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\HierarchyInterface',
  },
)

export type CompanyDataHierarchyExtensionInterface = Static<
  typeof CompanyDataHierarchyExtensionInterfaceSchema
>

export const CompanyDataHierarchyInterfaceSchema = Type.Object(
  {
    entity_id: Type.Optional(Type.Integer({ description: 'Entity ID.' })),
    entity_type: Type.Optional(Type.String({ description: 'Entity type.' })),
    extension_attributes: Type.Optional(CompanyDataHierarchyExtensionInterfaceSchema),
    structure_id: Type.Optional(Type.Integer({ description: 'Structure ID.' })),
    structure_parent_id: Type.Optional(Type.Integer({ description: 'Structure parent ID.' })),
  },
  {
    ref: 'company-data-hierarchy-interface',
    description: 'Company hierarchy DTO interface for WebAPI.',
  },
)

export type CompanyDataHierarchyInterface = Static<typeof CompanyDataHierarchyInterfaceSchema>

export const CompanyDataPermissionInterfaceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Id.' })),
    permission: Type.String({ description: 'Permission.' }),
    resource_id: Type.String({ description: 'Resource id.' }),
    role_id: Type.Optional(Type.Integer({ description: 'Role id.' })),
  },
  { ref: 'company-data-permission-interface', description: 'Permission interface.' },
)

export type CompanyDataPermissionInterface = Static<typeof CompanyDataPermissionInterfaceSchema>

export const CompanyDataRoleExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'company-data-role-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\RoleInterface',
  },
)

export type CompanyDataRoleExtensionInterface = Static<
  typeof CompanyDataRoleExtensionInterfaceSchema
>

export const CompanyDataRoleInterfaceSchema = Type.Object(
  {
    company_id: Type.Optional(Type.Integer({ description: 'Company id.' })),
    extension_attributes: Type.Optional(CompanyDataRoleExtensionInterfaceSchema),
    id: Type.Optional(Type.Integer({ description: 'Role id.' })),
    permissions: Type.Array(CompanyDataPermissionInterfaceSchema, { description: 'Permissions.' }),
    role_name: Type.Optional(Type.String({ description: 'Role name.' })),
  },
  { ref: 'company-data-role-interface', description: 'Role data transfer object interface.' },
)

export type CompanyDataRoleInterface = Static<typeof CompanyDataRoleInterfaceSchema>

export const CompanyDataRoleSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(CompanyDataRoleInterfaceSchema, { description: 'Roles list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'company-data-role-search-results-interface',
    description: 'Interface for role search results.',
  },
)

export type CompanyDataRoleSearchResultsInterface = Static<
  typeof CompanyDataRoleSearchResultsInterfaceSchema
>

export const CompanyDataTeamExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'company-data-team-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\TeamInterface',
  },
)

export type CompanyDataTeamExtensionInterface = Static<
  typeof CompanyDataTeamExtensionInterfaceSchema
>

export const CompanyDataTeamInterfaceSchema = Type.Object(
  {
    custom_attributes: Type.Optional(
      Type.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    description: Type.Optional(Type.String({ description: 'Description' })),
    extension_attributes: Type.Optional(CompanyDataTeamExtensionInterfaceSchema),
    id: Type.Optional(Type.Integer({ description: 'ID' })),
    name: Type.Optional(Type.String({ description: 'Name' })),
  },
  { ref: 'company-data-team-interface', description: 'Team interface' },
)

export type CompanyDataTeamInterface = Static<typeof CompanyDataTeamInterfaceSchema>

export const CompanyDataTeamSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(CompanyDataTeamInterfaceSchema, { description: 'Teams list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'company-data-team-search-results-interface',
    description: 'Interface for company team search results',
  },
)

export type CompanyDataTeamSearchResultsInterface = Static<
  typeof CompanyDataTeamSearchResultsInterfaceSchema
>

export const CustomerDataAddressExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'customer-data-address-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\AddressInterface',
  },
)

export type CustomerDataAddressExtensionInterface = Static<
  typeof CustomerDataAddressExtensionInterfaceSchema
>

export const CustomerDataRegionExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'customer-data-region-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\RegionInterface',
  },
)

export type CustomerDataRegionExtensionInterface = Static<
  typeof CustomerDataRegionExtensionInterfaceSchema
>

export const CustomerDataRegionInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(CustomerDataRegionExtensionInterfaceSchema),
    region: Type.String({ description: 'Region' }),
    region_code: Type.String({ description: 'Region code' }),
    region_id: Type.Integer({ description: 'Region id' }),
  },
  { ref: 'customer-data-region-interface', description: 'Customer address region interface.' },
)

export type CustomerDataRegionInterface = Static<typeof CustomerDataRegionInterfaceSchema>

export const CustomerDataAddressInterfaceSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'City name' })),
    company: Type.Optional(Type.String({ description: 'Company' })),
    country_id: Type.Optional(Type.String({ description: 'Country code in ISO_3166-2 format' })),
    custom_attributes: Type.Optional(
      Type.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    customer_id: Type.Optional(Type.Integer({ description: 'Customer ID' })),
    default_billing: Type.Optional(
      Type.Boolean({ description: 'If this address is default billing address' }),
    ),
    default_shipping: Type.Optional(
      Type.Boolean({ description: 'If this address is default shipping address.' }),
    ),
    extension_attributes: Type.Optional(CustomerDataAddressExtensionInterfaceSchema),
    fax: Type.Optional(Type.String({ description: 'Fax number' })),
    firstname: Type.Optional(Type.String({ description: 'First name' })),
    id: Type.Optional(Type.Integer({ description: 'ID' })),
    lastname: Type.Optional(Type.String({ description: 'Last name' })),
    middlename: Type.Optional(Type.String({ description: 'Middle name' })),
    postcode: Type.Optional(Type.String({ description: 'Postcode' })),
    prefix: Type.Optional(Type.String({ description: 'Prefix' })),
    region: Type.Optional(CustomerDataRegionInterfaceSchema),
    region_id: Type.Optional(Type.Integer({ description: 'Region ID' })),
    street: Type.Optional(Type.Array(Type.String(), { description: 'Street' })),
    suffix: Type.Optional(Type.String({ description: 'Suffix' })),
    telephone: Type.Optional(Type.String({ description: 'Telephone number' })),
    vat_id: Type.Optional(Type.String({ description: 'Vat id' })),
  },
  { ref: 'customer-data-address-interface', description: 'Customer address interface.' },
)

export type CustomerDataAddressInterface = Static<typeof CustomerDataAddressInterfaceSchema>

export const CustomerDataOptionInterfaceSchema = Type.Cyclic(
  {
    CustomerDataOptionInterfaceSchema: Type.Object(
      {
        label: Type.String({ description: 'Option label' }),
        options: Type.Optional(
          Type.Array(Type.Ref('CustomerDataOptionInterfaceSchema'), {
            description: 'Nested options',
          }),
        ),
        value: Type.Optional(Type.String({ description: 'Option value' })),
      },
      { description: 'Option interface.' },
    ),
  },
  'CustomerDataOptionInterfaceSchema',
  { ref: 'customer-data-option-interface' },
)

export type CustomerDataOptionInterface = Static<typeof CustomerDataOptionInterfaceSchema>

export const CustomerDataValidationRuleInterfaceSchema = Type.Object(
  {
    name: Type.String({ description: 'Validation rule name' }),
    value: Type.String({ description: 'Validation rule value' }),
  },
  { ref: 'customer-data-validation-rule-interface', description: 'Validation rule interface.' },
)

export type CustomerDataValidationRuleInterface = Static<
  typeof CustomerDataValidationRuleInterfaceSchema
>

export const CustomerDataAttributeMetadataInterfaceSchema = Type.Object(
  {
    attribute_code: Type.String({ description: 'Code of the attribute.' }),
    backend_type: Type.String({ description: 'Backend type.' }),
    data_model: Type.String({ description: 'Data model for attribute.' }),
    frontend_class: Type.String({
      description: 'Class which is used to display the attribute on frontend.',
    }),
    frontend_input: Type.String({ description: 'HTML for input element.' }),
    frontend_label: Type.String({
      description: 'Label which supposed to be displayed on frontend.',
    }),
    input_filter: Type.String({ description: 'Template used for input (e.g. "date")' }),
    is_filterable_in_grid: Type.Optional(
      Type.Boolean({ description: 'It is filterable in customer grid' }),
    ),
    is_searchable_in_grid: Type.Optional(
      Type.Boolean({ description: 'It is searchable in customer grid' }),
    ),
    is_used_in_grid: Type.Optional(Type.Boolean({ description: 'It is used in customer grid' })),
    is_visible_in_grid: Type.Optional(
      Type.Boolean({ description: 'It is visible in customer grid' }),
    ),
    multiline_count: Type.Integer({ description: 'Of lines of the attribute value.' }),
    note: Type.String({ description: 'The note attribute for the element.' }),
    options: Type.Array(CustomerDataOptionInterfaceSchema, {
      description: 'Options of the attribute (key => value pairs for select)',
    }),
    required: Type.Boolean({ description: 'Attribute is required.' }),
    sort_order: Type.Integer({ description: 'Attributes sort order.' }),
    store_label: Type.String({ description: 'Label of the store.' }),
    system: Type.Boolean({ description: 'This is a system attribute.' }),
    user_defined: Type.Boolean({ description: 'Current attribute has been defined by a user.' }),
    validation_rules: Type.Array(CustomerDataValidationRuleInterfaceSchema, {
      description: 'Validation rules.',
    }),
    visible: Type.Boolean({ description: 'Attribute is visible on frontend.' }),
  },
  {
    ref: 'customer-data-attribute-metadata-interface',
    description: 'Customer attribute metadata interface.',
  },
)

export type CustomerDataAttributeMetadataInterface = Static<
  typeof CustomerDataAttributeMetadataInterfaceSchema
>

export const CustomerDataCustomerExtensionInterfaceSchema = Type.Object(
  {
    amazon_id: Type.Optional(Type.String()),
    company_attributes: Type.Optional(CompanyDataCompanyCustomerInterfaceSchema),
    is_subscribed: Type.Optional(Type.Boolean()),
    vertex_customer_code: Type.Optional(Type.String()),
  },
  {
    ref: 'customer-data-customer-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\CustomerInterface',
  },
)

export type CustomerDataCustomerExtensionInterface = Static<
  typeof CustomerDataCustomerExtensionInterfaceSchema
>

export const CustomerDataCustomerInterfaceSchema = Type.Object(
  {
    addresses: Type.Optional(
      Type.Array(CustomerDataAddressInterfaceSchema, { description: 'Customer addresses.' }),
    ),
    confirmation: Type.Optional(Type.String({ description: 'Confirmation' })),
    created_at: Type.Optional(Type.String({ description: 'Created at time' })),
    created_in: Type.Optional(Type.String({ description: 'Created in area' })),
    custom_attributes: Type.Optional(
      Type.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    default_billing: Type.Optional(Type.String({ description: 'Default billing address id' })),
    default_shipping: Type.Optional(Type.String({ description: 'Default shipping address id' })),
    disable_auto_group_change: Type.Optional(
      Type.Integer({ description: 'Disable auto group change flag.' }),
    ),
    dob: Type.Optional(Type.String({ description: 'Date of birth' })),
    email: Type.String({ description: 'Email address' }),
    extension_attributes: Type.Optional(CustomerDataCustomerExtensionInterfaceSchema),
    firstname: Type.String({ description: 'First name' }),
    gender: Type.Optional(Type.Integer({ description: 'Gender' })),
    group_id: Type.Optional(Type.Integer({ description: 'Group id' })),
    id: Type.Optional(Type.Integer({ description: 'Customer id' })),
    lastname: Type.String({ description: 'Last name' }),
    middlename: Type.Optional(Type.String({ description: 'Middle name' })),
    prefix: Type.Optional(Type.String({ description: 'Prefix' })),
    store_id: Type.Optional(Type.Integer({ description: 'Store id' })),
    suffix: Type.Optional(Type.String({ description: 'Suffix' })),
    taxvat: Type.Optional(Type.String({ description: 'Tax Vat' })),
    updated_at: Type.Optional(Type.String({ description: 'Updated at time' })),
    website_id: Type.Optional(Type.Integer({ description: 'Website id' })),
  },
  { ref: 'customer-data-customer-interface', description: 'Customer interface.' },
)

export type CustomerDataCustomerInterface = Static<typeof CustomerDataCustomerInterfaceSchema>

export const CustomerDataCustomerSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(CustomerDataCustomerInterfaceSchema, { description: 'Customers list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'customer-data-customer-search-results-interface',
    description: 'Interface for customer search results.',
  },
)

export type CustomerDataCustomerSearchResultsInterface = Static<
  typeof CustomerDataCustomerSearchResultsInterfaceSchema
>

export const CustomerDataGroupExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'customer-data-group-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\GroupInterface',
  },
)

export type CustomerDataGroupExtensionInterface = Static<
  typeof CustomerDataGroupExtensionInterfaceSchema
>

export const CustomerDataGroupInterfaceSchema = Type.Object(
  {
    code: Type.String({ description: 'Code' }),
    extension_attributes: Type.Optional(CustomerDataGroupExtensionInterfaceSchema),
    id: Type.Optional(Type.Integer({ description: 'Id' })),
    tax_class_id: Type.Integer({ description: 'Tax class id' }),
    tax_class_name: Type.Optional(Type.String({ description: 'Tax class name' })),
  },
  { ref: 'customer-data-group-interface', description: 'Customer group interface.' },
)

export type CustomerDataGroupInterface = Static<typeof CustomerDataGroupInterfaceSchema>

export const CustomerDataGroupSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(CustomerDataGroupInterfaceSchema, { description: 'Customer groups list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'customer-data-group-search-results-interface',
    description: 'Interface for customer groups search results.',
  },
)

export type CustomerDataGroupSearchResultsInterface = Static<
  typeof CustomerDataGroupSearchResultsInterfaceSchema
>

export const CustomerDataValidationResultsInterfaceSchema = Type.Object(
  {
    messages: Type.Array(Type.String(), {
      description:
        'Error messages as array in case of validation failure, else return empty array.',
    }),
    valid: Type.Boolean({ description: 'If the provided data is valid.' }),
  },
  {
    ref: 'customer-data-validation-results-interface',
    description: 'Validation results interface.',
  },
)

export type CustomerDataValidationResultsInterface = Static<
  typeof CustomerDataValidationResultsInterfaceSchema
>

export const DirectoryDataCountryInformationExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'directory-data-country-information-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CountryInformationInterface',
  },
)

export type DirectoryDataCountryInformationExtensionInterface = Static<
  typeof DirectoryDataCountryInformationExtensionInterfaceSchema
>

export const DirectoryDataRegionInformationExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'directory-data-region-information-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\RegionInformationInterface',
  },
)

export type DirectoryDataRegionInformationExtensionInterface = Static<
  typeof DirectoryDataRegionInformationExtensionInterfaceSchema
>

export const DirectoryDataRegionInformationInterfaceSchema = Type.Object(
  {
    code: Type.String({ description: 'Region code' }),
    extension_attributes: Type.Optional(DirectoryDataRegionInformationExtensionInterfaceSchema),
    id: Type.String({ description: 'Region id' }),
    name: Type.String({ description: 'Region name' }),
  },
  {
    ref: 'directory-data-region-information-interface',
    description: 'Region Information interface.',
  },
)

export type DirectoryDataRegionInformationInterface = Static<
  typeof DirectoryDataRegionInformationInterfaceSchema
>

export const DirectoryDataCountryInformationInterfaceSchema = Type.Object(
  {
    available_regions: Type.Optional(
      Type.Array(DirectoryDataRegionInformationInterfaceSchema, {
        description: 'The available regions for the store.',
      }),
    ),
    extension_attributes: Type.Optional(DirectoryDataCountryInformationExtensionInterfaceSchema),
    full_name_english: Type.String({
      description: 'The country full name (in English) for the store.',
    }),
    full_name_locale: Type.String({
      description: 'The country full name (in store locale) for the store.',
    }),
    id: Type.String({ description: 'The country id for the store.' }),
    three_letter_abbreviation: Type.String({
      description: 'The country 3 letter abbreviation for the store.',
    }),
    two_letter_abbreviation: Type.String({
      description: 'The country 2 letter abbreviation for the store.',
    }),
  },
  {
    ref: 'directory-data-country-information-interface',
    description: 'Country Information interface.',
  },
)

export type DirectoryDataCountryInformationInterface = Static<
  typeof DirectoryDataCountryInformationInterfaceSchema
>

export const DirectoryDataCurrencyInformationExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'directory-data-currency-information-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CurrencyInformationInterface',
  },
)

export type DirectoryDataCurrencyInformationExtensionInterface = Static<
  typeof DirectoryDataCurrencyInformationExtensionInterfaceSchema
>

export const DirectoryDataExchangeRateExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'directory-data-exchange-rate-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\ExchangeRateInterface',
  },
)

export type DirectoryDataExchangeRateExtensionInterface = Static<
  typeof DirectoryDataExchangeRateExtensionInterfaceSchema
>

export const DirectoryDataExchangeRateInterfaceSchema = Type.Object(
  {
    currency_to: Type.String({
      description: 'The currency code associated with the exchange rate.',
    }),
    extension_attributes: Type.Optional(DirectoryDataExchangeRateExtensionInterfaceSchema),
    rate: Type.Number({
      description: "The exchange rate for the associated currency and the store's base currency.",
    }),
  },
  { ref: 'directory-data-exchange-rate-interface', description: 'Exchange Rate interface.' },
)

export type DirectoryDataExchangeRateInterface = Static<
  typeof DirectoryDataExchangeRateInterfaceSchema
>

export const DirectoryDataCurrencyInformationInterfaceSchema = Type.Object(
  {
    available_currency_codes: Type.Array(Type.String(), {
      description: 'The list of allowed currency codes for the store.',
    }),
    base_currency_code: Type.String({ description: 'The base currency code for the store.' }),
    base_currency_symbol: Type.String({
      description: 'The currency symbol of the base currency for the store.',
    }),
    default_display_currency_code: Type.String({
      description: 'The default display currency code for the store.',
    }),
    default_display_currency_symbol: Type.String({
      description: 'The currency symbol of the default display currency for the store.',
    }),
    exchange_rates: Type.Array(DirectoryDataExchangeRateInterfaceSchema, {
      description: 'The list of exchange rate information for the store.',
    }),
    extension_attributes: Type.Optional(DirectoryDataCurrencyInformationExtensionInterfaceSchema),
  },
  {
    ref: 'directory-data-currency-information-interface',
    description: 'Currency Information interface.',
  },
)

export type DirectoryDataCurrencyInformationInterface = Static<
  typeof DirectoryDataCurrencyInformationInterfaceSchema
>

export const EavDataAttributeGroupExtensionInterfaceSchema = Type.Object(
  { attribute_group_code: Type.Optional(Type.String()), sort_order: Type.Optional(Type.String()) },
  {
    ref: 'eav-data-attribute-group-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeGroupInterface',
  },
)

export type EavDataAttributeGroupExtensionInterface = Static<
  typeof EavDataAttributeGroupExtensionInterfaceSchema
>

export const EavDataAttributeGroupInterfaceSchema = Type.Object(
  {
    attribute_group_id: Type.Optional(Type.String({ description: 'Id' })),
    attribute_group_name: Type.Optional(Type.String({ description: 'Name' })),
    attribute_set_id: Type.Optional(Type.Integer({ description: 'Attribute set id' })),
    extension_attributes: Type.Optional(EavDataAttributeGroupExtensionInterfaceSchema),
  },
  { ref: 'eav-data-attribute-group-interface', description: 'Interface AttributeGroupInterface' },
)

export type EavDataAttributeGroupInterface = Static<typeof EavDataAttributeGroupInterfaceSchema>

export const EavDataAttributeGroupSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(EavDataAttributeGroupInterfaceSchema, {
      description: 'Attribute sets list.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'eav-data-attribute-group-search-results-interface',
    description: 'Interface AttributeGroupSearchResultsInterface',
  },
)

export type EavDataAttributeGroupSearchResultsInterface = Static<
  typeof EavDataAttributeGroupSearchResultsInterfaceSchema
>

export const EavDataAttributeSetExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'eav-data-attribute-set-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeSetInterface',
  },
)

export type EavDataAttributeSetExtensionInterface = Static<
  typeof EavDataAttributeSetExtensionInterfaceSchema
>

export const EavDataAttributeSetInterfaceSchema = Type.Object(
  {
    attribute_set_id: Type.Optional(Type.Integer({ description: 'Attribute set ID' })),
    attribute_set_name: Type.String({ description: 'Attribute set name' }),
    entity_type_id: Type.Optional(Type.Integer({ description: 'Attribute set entity type id' })),
    extension_attributes: Type.Optional(EavDataAttributeSetExtensionInterfaceSchema),
    sort_order: Type.Integer({ description: 'Attribute set sort order index' }),
  },
  { ref: 'eav-data-attribute-set-interface', description: 'Interface AttributeSetInterface' },
)

export type EavDataAttributeSetInterface = Static<typeof EavDataAttributeSetInterfaceSchema>

export const EavDataAttributeSetSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(EavDataAttributeSetInterfaceSchema, { description: 'Attribute sets list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'eav-data-attribute-set-search-results-interface',
    description: 'Interface AttributeSetSearchResultsInterface',
  },
)

export type EavDataAttributeSetSearchResultsInterface = Static<
  typeof EavDataAttributeSetSearchResultsInterfaceSchema
>

export const ErrorParametersItemSchema = Type.Object(
  {
    fieldName: Type.Optional(Type.String({ description: 'Missing or invalid field name' })),
    fieldValue: Type.Optional(Type.String({ description: 'Incorrect field value' })),
    resources: Type.Optional(Type.String({ description: 'ACL resource' })),
  },
  { ref: 'error-parameters-item', description: 'Error parameters item' },
)

export type ErrorParametersItem = Static<typeof ErrorParametersItemSchema>

export const ErrorParametersSchema = Type.Array(ErrorParametersItemSchema, {
  ref: 'error-parameters',
  description: 'Error parameters list',
})

export type ErrorParameters = Static<typeof ErrorParametersSchema>

export const ErrorErrorsItemSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'Error message' })),
    parameters: Type.Optional(ErrorParametersSchema),
  },
  { ref: 'error-errors-item', description: 'Error details' },
)

export type ErrorErrorsItem = Static<typeof ErrorErrorsItemSchema>

export const ErrorErrorsSchema = Type.Array(ErrorErrorsItemSchema, {
  ref: 'error-errors',
  description: 'Errors list',
})

export type ErrorErrors = Static<typeof ErrorErrorsSchema>

export const ErrorResponseSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'Error code' })),
    errors: Type.Optional(ErrorErrorsSchema),
    message: Type.String({ description: 'Error message' }),
    parameters: Type.Optional(ErrorParametersSchema),
    trace: Type.Optional(Type.String({ description: 'Stack trace' })),
  },
  { ref: 'error-response' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const FrameworkMetadataObjectInterfaceSchema = Type.Object(
  { attribute_code: Type.String({ description: 'Code of the attribute.' }) },
  {
    ref: 'framework-metadata-object-interface',
    description: 'Provides metadata about an attribute.',
  },
)

export type FrameworkMetadataObjectInterface = Static<typeof FrameworkMetadataObjectInterfaceSchema>

export const FrameworkSearchAggregationValueInterfaceSchema = Type.Object(
  {
    metrics: Type.Array(Type.String(), { description: 'Metrics' }),
    value: Type.String({ description: 'Aggregation' }),
  },
  {
    ref: 'framework-search-aggregation-value-interface',
    description: 'Interface \\Magento\\Framework\\Api\\Search\\AggregationValueInterface',
  },
)

export type FrameworkSearchAggregationValueInterface = Static<
  typeof FrameworkSearchAggregationValueInterfaceSchema
>

export const FrameworkSearchBucketInterfaceSchema = Type.Object(
  {
    name: Type.String({ description: 'Field name' }),
    values: Type.Array(FrameworkSearchAggregationValueInterfaceSchema, {
      description: 'Field values',
    }),
  },
  { ref: 'framework-search-bucket-interface', description: 'Facet Bucket' },
)

export type FrameworkSearchBucketInterface = Static<typeof FrameworkSearchBucketInterfaceSchema>

export const FrameworkSearchAggregationInterfaceSchema = Type.Object(
  {
    bucket_names: Type.Array(Type.String(), { description: 'Document field names' }),
    buckets: Type.Array(FrameworkSearchBucketInterfaceSchema, {
      description: 'All Document fields',
    }),
  },
  { ref: 'framework-search-aggregation-interface', description: 'Faceted data' },
)

export type FrameworkSearchAggregationInterface = Static<
  typeof FrameworkSearchAggregationInterfaceSchema
>

export const FrameworkSearchDocumentInterfaceSchema = Type.Object(
  {
    custom_attributes: Type.Optional(
      Type.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    id: Type.Integer(),
  },
  {
    ref: 'framework-search-document-interface',
    description: 'Interface \\Magento\\Framework\\Api\\Search\\DocumentInterface',
  },
)

export type FrameworkSearchDocumentInterface = Static<typeof FrameworkSearchDocumentInterfaceSchema>

export const FrameworkSearchSearchCriteriaInterfaceSchema = Type.Object(
  {
    current_page: Type.Optional(Type.Integer({ description: 'Current page.' })),
    filter_groups: Type.Array(FrameworkSearchFilterGroupSchema, {
      description: 'A list of filter groups.',
    }),
    page_size: Type.Optional(Type.Integer({ description: 'Page size.' })),
    request_name: Type.String(),
    sort_orders: Type.Optional(
      Type.Array(FrameworkSortOrderSchema, { description: 'Sort order.' }),
    ),
  },
  {
    ref: 'framework-search-search-criteria-interface',
    description: 'Interface SearchCriteriaInterface',
  },
)

export type FrameworkSearchSearchCriteriaInterface = Static<
  typeof FrameworkSearchSearchCriteriaInterfaceSchema
>

export const FrameworkSearchSearchResultInterfaceSchema = Type.Object(
  {
    aggregations: FrameworkSearchAggregationInterfaceSchema,
    items: Type.Array(FrameworkSearchDocumentInterfaceSchema),
    search_criteria: FrameworkSearchSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'framework-search-search-result-interface',
    description: 'Interface SearchResultInterface',
  },
)

export type FrameworkSearchSearchResultInterface = Static<
  typeof FrameworkSearchSearchResultInterfaceSchema
>

export const GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'gift-card-account-data-gift-card-account-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\GiftCardAccount\\Api\\Data\\GiftCardAccountInterface',
  },
)

export type GiftCardAccountDataGiftCardAccountExtensionInterface = Static<
  typeof GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema
>

export const GiftCardAccountDataGiftCardAccountInterfaceSchema = Type.Object(
  {
    base_gift_cards_amount: Type.Number({ description: 'Cards amount in base currency' }),
    base_gift_cards_amount_used: Type.Number({ description: 'Cards amount used in base currency' }),
    extension_attributes: Type.Optional(GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema),
    gift_cards: Type.Array(Type.String(), { description: 'Cards codes' }),
    gift_cards_amount: Type.Number({ description: 'Cards amount in quote currency' }),
    gift_cards_amount_used: Type.Number({ description: 'Cards amount used in quote currency' }),
  },
  {
    ref: 'gift-card-account-data-gift-card-account-interface',
    description: 'Gift Card Account data',
  },
)

export type GiftCardAccountDataGiftCardAccountInterface = Static<
  typeof GiftCardAccountDataGiftCardAccountInterfaceSchema
>

export const GiftCardAccountDataGiftCardInterfaceSchema = Type.Object(
  {
    amount: Type.Number({ description: 'Amount' }),
    base_amount: Type.Number({ description: 'Base Amount' }),
    code: Type.String({ description: 'Code' }),
    id: Type.Integer({ description: 'Id' }),
  },
  { ref: 'gift-card-account-data-gift-card-interface', description: 'Gift Card data' },
)

export type GiftCardAccountDataGiftCardInterface = Static<
  typeof GiftCardAccountDataGiftCardInterfaceSchema
>

export const GiftMessageDataMessageExtensionInterfaceSchema = Type.Object(
  {
    entity_id: Type.Optional(Type.String()),
    entity_type: Type.Optional(Type.String()),
    wrapping_add_printed_card: Type.Optional(Type.Boolean()),
    wrapping_allow_gift_receipt: Type.Optional(Type.Boolean()),
    wrapping_id: Type.Optional(Type.Integer()),
  },
  {
    ref: 'gift-message-data-message-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\GiftMessage\\Api\\Data\\MessageInterface',
  },
)

export type GiftMessageDataMessageExtensionInterface = Static<
  typeof GiftMessageDataMessageExtensionInterfaceSchema
>

export const GiftMessageDataMessageInterfaceSchema = Type.Object(
  {
    customer_id: Type.Optional(Type.Integer({ description: 'Customer ID. Otherwise, null.' })),
    extension_attributes: Type.Optional(GiftMessageDataMessageExtensionInterfaceSchema),
    gift_message_id: Type.Optional(
      Type.Integer({ description: 'Gift message ID. Otherwise, null.' }),
    ),
    message: Type.String({ description: 'Message text.' }),
    recipient: Type.String({ description: 'Recipient name.' }),
    sender: Type.String({ description: 'Sender name.' }),
  },
  { ref: 'gift-message-data-message-interface', description: 'Interface MessageInterface' },
)

export type GiftMessageDataMessageInterface = Static<typeof GiftMessageDataMessageInterfaceSchema>

export const GiftWrappingDataWrappingExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'gift-wrapping-data-wrapping-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\GiftWrapping\\Api\\Data\\WrappingInterface',
  },
)

export type GiftWrappingDataWrappingExtensionInterface = Static<
  typeof GiftWrappingDataWrappingExtensionInterfaceSchema
>

export const GiftWrappingDataWrappingInterfaceSchema = Type.Object(
  {
    base_currency_code: Type.Optional(Type.String()),
    base_price: Type.Number(),
    design: Type.String(),
    extension_attributes: Type.Optional(GiftWrappingDataWrappingExtensionInterfaceSchema),
    image_base64_content: Type.Optional(Type.String()),
    image_name: Type.Optional(Type.String()),
    image_url: Type.Optional(Type.String({ description: 'Wrapping image URL.' })),
    status: Type.Integer(),
    website_ids: Type.Optional(Type.Array(Type.Integer())),
    wrapping_id: Type.Optional(Type.Integer()),
  },
  { ref: 'gift-wrapping-data-wrapping-interface', description: 'Interface WrappingInterface' },
)

export type GiftWrappingDataWrappingInterface = Static<
  typeof GiftWrappingDataWrappingInterfaceSchema
>

export const GiftWrappingDataWrappingSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(GiftWrappingDataWrappingInterfaceSchema, { description: 'Items' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'gift-wrapping-data-wrapping-search-results-interface',
    description: 'Interface WrappingSearchResultsInterface',
  },
)

export type GiftWrappingDataWrappingSearchResultsInterface = Static<
  typeof GiftWrappingDataWrappingSearchResultsInterfaceSchema
>

export const NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'negotiable-quote-data-attachment-content-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\AttachmentContentInterface',
  },
)

export type NegotiableQuoteDataAttachmentContentExtensionInterface = Static<
  typeof NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema
>

export const NegotiableQuoteDataAttachmentContentInterfaceSchema = Type.Object(
  {
    base64_encoded_data: Type.String({ description: 'Media data (base64 encoded content).' }),
    extension_attributes: Type.Optional(
      NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema,
    ),
    name: Type.String({ description: 'File name.' }),
    type: Type.String({ description: 'MIME type.' }),
  },
  {
    ref: 'negotiable-quote-data-attachment-content-interface',
    description: 'Attachment files content interface.',
  },
)

export type NegotiableQuoteDataAttachmentContentInterface = Static<
  typeof NegotiableQuoteDataAttachmentContentInterfaceSchema
>

export const NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'negotiable-quote-data-comment-attachment-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentAttachmentInterface',
  },
)

export type NegotiableQuoteDataCommentAttachmentExtensionInterface = Static<
  typeof NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema
>

export const NegotiableQuoteDataCommentAttachmentInterfaceSchema = Type.Object(
  {
    attachment_id: Type.Integer({ description: 'Attachment ID.' }),
    comment_id: Type.Integer({ description: 'Comment ID.' }),
    extension_attributes: Type.Optional(
      NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema,
    ),
    file_name: Type.String({ description: 'File name.' }),
    file_path: Type.String({ description: 'File path.' }),
    file_type: Type.String({ description: 'File type.' }),
  },
  {
    ref: 'negotiable-quote-data-comment-attachment-interface',
    description: 'Interface for quote comment attachment.',
  },
)

export type NegotiableQuoteDataCommentAttachmentInterface = Static<
  typeof NegotiableQuoteDataCommentAttachmentInterfaceSchema
>

export const NegotiableQuoteDataCommentExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'negotiable-quote-data-comment-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentInterface',
  },
)

export type NegotiableQuoteDataCommentExtensionInterface = Static<
  typeof NegotiableQuoteDataCommentExtensionInterfaceSchema
>

export const NegotiableQuoteDataCommentInterfaceSchema = Type.Object(
  {
    attachments: Type.Array(NegotiableQuoteDataCommentAttachmentInterfaceSchema, {
      description: 'Existing attachments.',
    }),
    comment: Type.String({ description: 'Comment.' }),
    created_at: Type.String({ description: 'Comment created at.' }),
    creator_id: Type.Integer({ description: 'Comment creator ID.' }),
    creator_type: Type.Integer({ description: 'The comment creator type.' }),
    entity_id: Type.Integer({ description: 'Comment ID.' }),
    extension_attributes: Type.Optional(NegotiableQuoteDataCommentExtensionInterfaceSchema),
    is_decline: Type.Integer({ description: 'Is quote was declined by seller.' }),
    is_draft: Type.Integer({ description: 'Is quote draft flag.' }),
    parent_id: Type.Integer({ description: 'Negotiable quote ID, that this comment belongs to.' }),
  },
  { ref: 'negotiable-quote-data-comment-interface', description: 'Interface CommentInterface' },
)

export type NegotiableQuoteDataCommentInterface = Static<
  typeof NegotiableQuoteDataCommentInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'negotiable-quote-data-negotiable-quote-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteInterface',
  },
)

export type NegotiableQuoteDataNegotiableQuoteExtensionInterface = Static<
  typeof NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteInterfaceSchema = Type.Object(
  {
    applied_rule_ids: Type.String({ description: 'Quote rules.' }),
    base_negotiated_total_price: Type.Optional(
      Type.Number({ description: 'Quote negotiated total price in base currency.' }),
    ),
    base_original_total_price: Type.Optional(
      Type.Number({ description: 'Quote original total price in base currency.' }),
    ),
    creator_id: Type.Integer({ description: 'Quote creator id.' }),
    creator_type: Type.Integer({ description: 'Quote creator type.' }),
    deleted_sku: Type.String({ description: 'Deleted products sku.' }),
    email_notification_status: Type.Integer({ description: 'Email notification status.' }),
    expiration_period: Type.String({ description: 'Expiration period.' }),
    extension_attributes: Type.Optional(NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema),
    has_unconfirmed_changes: Type.Boolean({ description: 'Has unconfirmed changes.' }),
    is_address_draft: Type.Boolean({ description: 'Is address draft.' }),
    is_customer_price_changed: Type.Boolean({ description: 'Customer price changes.' }),
    is_regular_quote: Type.Boolean({ description: 'Is regular quote.' }),
    is_shipping_tax_changed: Type.Boolean({ description: 'Shipping tax changes.' }),
    negotiated_price_type: Type.Integer({ description: 'Negotiated price type.' }),
    negotiated_price_value: Type.Number({ description: 'Negotiated price value.' }),
    negotiated_total_price: Type.Optional(
      Type.Number({ description: 'Quote negotiated total price.' }),
    ),
    notifications: Type.Integer({ description: 'Quote notifications.' }),
    original_total_price: Type.Optional(
      Type.Number({ description: 'Quote original total price.' }),
    ),
    quote_id: Type.Integer({ description: 'Negotiable quote ID.' }),
    quote_name: Type.String({ description: 'Negotiable quote name.' }),
    shipping_price: Type.Number({ description: 'Proposed shipping price.' }),
    status: Type.String({ description: 'Negotiable quote status.' }),
  },
  {
    ref: 'negotiable-quote-data-negotiable-quote-interface',
    description: 'Interface NegotiableQuoteInterface',
  },
)

export type NegotiableQuoteDataNegotiableQuoteInterface = Static<
  typeof NegotiableQuoteDataNegotiableQuoteInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'negotiable-quote-data-negotiable-quote-item-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemInterface',
  },
)

export type NegotiableQuoteDataNegotiableQuoteItemExtensionInterface = Static<
  typeof NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(
      NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema,
    ),
    item_id: Type.Integer({ description: 'Quote item id' }),
    original_discount_amount: Type.Number({ description: 'Quote item original discount amount' }),
    original_price: Type.Number({ description: 'Quote item original price' }),
    original_tax_amount: Type.Number({ description: 'Quote item original tax amount' }),
  },
  {
    ref: 'negotiable-quote-data-negotiable-quote-item-interface',
    description: 'Interface CompanyQuoteConfigInterface',
  },
)

export type NegotiableQuoteDataNegotiableQuoteItemInterface = Static<
  typeof NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema
>

export const PaymentDataPaymentAdditionalInfoInterfaceSchema = Type.Object(
  {
    key: Type.String({ description: 'Object key' }),
    value: Type.String({ description: 'Object value' }),
  },
  {
    ref: 'payment-data-payment-additional-info-interface',
    description: 'Payment additional info interface.',
  },
)

export type PaymentDataPaymentAdditionalInfoInterface = Static<
  typeof PaymentDataPaymentAdditionalInfoInterfaceSchema
>

export const QuoteDataShippingAssignmentExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'quote-data-shipping-assignment-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingAssignmentInterface',
  },
)

export type QuoteDataShippingAssignmentExtensionInterface = Static<
  typeof QuoteDataShippingAssignmentExtensionInterfaceSchema
>

export const QuoteDataCartItemExtensionInterfaceSchema = Type.Object(
  { negotiable_quote_item: Type.Optional(NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema) },
  {
    ref: 'quote-data-cart-item-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartItemInterface',
  },
)

export type QuoteDataCartItemExtensionInterface = Static<
  typeof QuoteDataCartItemExtensionInterfaceSchema
>

export const QuoteDataProductOptionExtensionInterfaceSchema = Type.Object(
  {
    bundle_options: Type.Optional(Type.Array(BundleDataBundleOptionInterfaceSchema)),
    configurable_item_options: Type.Optional(
      Type.Array(ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema),
    ),
    custom_options: Type.Optional(Type.Array(CatalogDataCustomOptionInterfaceSchema)),
    downloadable_option: Type.Optional(DownloadableDataDownloadableOptionInterfaceSchema),
    giftcard_item_option: Type.Optional(GiftCardDataGiftCardOptionInterfaceSchema),
  },
  {
    ref: 'quote-data-product-option-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ProductOptionInterface',
  },
)

export type QuoteDataProductOptionExtensionInterface = Static<
  typeof QuoteDataProductOptionExtensionInterfaceSchema
>

export const QuoteDataProductOptionInterfaceSchema = Type.Object(
  { extension_attributes: Type.Optional(QuoteDataProductOptionExtensionInterfaceSchema) },
  { ref: 'quote-data-product-option-interface', description: 'Product option interface' },
)

export type QuoteDataProductOptionInterface = Static<typeof QuoteDataProductOptionInterfaceSchema>

export const QuoteDataCartItemInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(QuoteDataCartItemExtensionInterfaceSchema),
    item_id: Type.Optional(Type.Integer({ description: 'Item ID. Otherwise, null.' })),
    name: Type.Optional(Type.String({ description: 'Product name. Otherwise, null.' })),
    price: Type.Optional(Type.Number({ description: 'Product price. Otherwise, null.' })),
    product_option: Type.Optional(QuoteDataProductOptionInterfaceSchema),
    product_type: Type.Optional(Type.String({ description: 'Product type. Otherwise, null.' })),
    qty: Type.Number({ description: 'Product quantity.' }),
    quote_id: Type.String({ description: 'Quote id.' }),
    sku: Type.Optional(Type.String({ description: 'Product SKU. Otherwise, null.' })),
  },
  { ref: 'quote-data-cart-item-interface', description: 'Interface CartItemInterface' },
)

export type QuoteDataCartItemInterface = Static<typeof QuoteDataCartItemInterfaceSchema>

export const QuoteDataShippingExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'quote-data-shipping-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingInterface',
  },
)

export type QuoteDataShippingExtensionInterface = Static<
  typeof QuoteDataShippingExtensionInterfaceSchema
>

export const QuoteDataShippingInterfaceSchema = Type.Object(
  {
    address: QuoteDataAddressInterfaceSchema,
    extension_attributes: Type.Optional(QuoteDataShippingExtensionInterfaceSchema),
    method: Type.String({ description: 'Shipping method' }),
  },
  { ref: 'quote-data-shipping-interface', description: 'Interface ShippingInterface' },
)

export type QuoteDataShippingInterface = Static<typeof QuoteDataShippingInterfaceSchema>

export const QuoteDataShippingAssignmentInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(QuoteDataShippingAssignmentExtensionInterfaceSchema),
    items: Type.Array(QuoteDataCartItemInterfaceSchema),
    shipping: QuoteDataShippingInterfaceSchema,
  },
  {
    ref: 'quote-data-shipping-assignment-interface',
    description: 'Interface ShippingAssignmentInterface',
  },
)

export type QuoteDataShippingAssignmentInterface = Static<
  typeof QuoteDataShippingAssignmentInterfaceSchema
>

export const QuoteDataCartExtensionInterfaceSchema = Type.Object(
  {
    amazon_order_reference_id: Type.Optional(Type.String()),
    negotiable_quote: Type.Optional(NegotiableQuoteDataNegotiableQuoteInterfaceSchema),
    shipping_assignments: Type.Optional(Type.Array(QuoteDataShippingAssignmentInterfaceSchema)),
  },
  {
    ref: 'quote-data-cart-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartInterface',
  },
)

export type QuoteDataCartExtensionInterface = Static<typeof QuoteDataCartExtensionInterfaceSchema>

export const QuoteDataCurrencyExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'quote-data-currency-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CurrencyInterface',
  },
)

export type QuoteDataCurrencyExtensionInterface = Static<
  typeof QuoteDataCurrencyExtensionInterfaceSchema
>

export const QuoteDataCurrencyInterfaceSchema = Type.Object(
  {
    base_currency_code: Type.Optional(Type.String({ description: 'Base currency code' })),
    base_to_global_rate: Type.Optional(
      Type.Number({ description: 'Base currency to global currency rate' }),
    ),
    base_to_quote_rate: Type.Optional(
      Type.Number({ description: 'Base currency to quote currency rate' }),
    ),
    extension_attributes: Type.Optional(QuoteDataCurrencyExtensionInterfaceSchema),
    global_currency_code: Type.Optional(Type.String({ description: 'Global currency code' })),
    quote_currency_code: Type.Optional(Type.String({ description: 'Quote currency code' })),
    store_currency_code: Type.Optional(Type.String({ description: 'Store currency code' })),
    store_to_base_rate: Type.Optional(
      Type.Number({ description: 'Store currency to base currency rate' }),
    ),
    store_to_quote_rate: Type.Optional(
      Type.Number({ description: 'Store currency to quote currency rate' }),
    ),
  },
  { ref: 'quote-data-currency-interface', description: 'Interface CurrencyInterface' },
)

export type QuoteDataCurrencyInterface = Static<typeof QuoteDataCurrencyInterfaceSchema>

export const QuoteDataCartInterfaceSchema = Type.Object(
  {
    billing_address: Type.Optional(QuoteDataAddressInterfaceSchema),
    converted_at: Type.Optional(
      Type.String({ description: 'Cart conversion date and time. Otherwise, null.' }),
    ),
    created_at: Type.Optional(
      Type.String({ description: 'Cart creation date and time. Otherwise, null.' }),
    ),
    currency: Type.Optional(QuoteDataCurrencyInterfaceSchema),
    customer: CustomerDataCustomerInterfaceSchema,
    customer_is_guest: Type.Optional(
      Type.Boolean({ description: 'For guest customers, false for logged in customers' }),
    ),
    customer_note: Type.Optional(Type.String({ description: 'Notice text' })),
    customer_note_notify: Type.Optional(
      Type.Boolean({ description: 'Customer notification flag' }),
    ),
    customer_tax_class_id: Type.Optional(Type.Integer({ description: 'Customer tax class ID.' })),
    extension_attributes: Type.Optional(QuoteDataCartExtensionInterfaceSchema),
    id: Type.Integer({ description: 'Cart/quote ID.' }),
    is_active: Type.Optional(
      Type.Boolean({ description: 'Active status flag value. Otherwise, null.' }),
    ),
    is_virtual: Type.Optional(
      Type.Boolean({ description: 'Virtual flag value. Otherwise, null.' }),
    ),
    items: Type.Optional(
      Type.Array(QuoteDataCartItemInterfaceSchema, {
        description: 'Array of items. Otherwise, null.',
      }),
    ),
    items_count: Type.Optional(
      Type.Integer({
        description: 'Number of different items or products in the cart. Otherwise, null.',
      }),
    ),
    items_qty: Type.Optional(
      Type.Number({ description: 'Total quantity of all cart items. Otherwise, null.' }),
    ),
    orig_order_id: Type.Optional(
      Type.Integer({ description: 'Original order ID. Otherwise, null.' }),
    ),
    reserved_order_id: Type.Optional(
      Type.String({ description: 'Reserved order ID. Otherwise, null.' }),
    ),
    store_id: Type.Integer({ description: 'Store identifier' }),
    updated_at: Type.Optional(
      Type.String({ description: 'Cart last update date and time. Otherwise, null.' }),
    ),
  },
  { ref: 'quote-data-cart-interface', description: 'Interface CartInterface' },
)

export type QuoteDataCartInterface = Static<typeof QuoteDataCartInterfaceSchema>

export const QuoteDataCartSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(QuoteDataCartInterfaceSchema, { description: 'Carts list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'quote-data-cart-search-results-interface',
    description: 'Interface CartSearchResultsInterface',
  },
)

export type QuoteDataCartSearchResultsInterface = Static<
  typeof QuoteDataCartSearchResultsInterfaceSchema
>

export const QuoteDataPaymentExtensionInterfaceSchema = Type.Object(
  { agreement_ids: Type.Optional(Type.Array(Type.String())) },
  {
    ref: 'quote-data-payment-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\PaymentInterface',
  },
)

export type QuoteDataPaymentExtensionInterface = Static<
  typeof QuoteDataPaymentExtensionInterfaceSchema
>

export const QuoteDataPaymentInterfaceSchema = Type.Object(
  {
    additional_data: Type.Optional(
      Type.Array(Type.String(), { description: 'Payment additional details' }),
    ),
    extension_attributes: Type.Optional(QuoteDataPaymentExtensionInterfaceSchema),
    method: Type.String({ description: 'Payment method code' }),
    po_number: Type.Optional(Type.String({ description: 'Purchase order number' })),
  },
  { ref: 'quote-data-payment-interface', description: 'Interface PaymentInterface' },
)

export type QuoteDataPaymentInterface = Static<typeof QuoteDataPaymentInterfaceSchema>

export const QuoteDataShippingMethodExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'quote-data-shipping-method-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingMethodInterface',
  },
)

export type QuoteDataShippingMethodExtensionInterface = Static<
  typeof QuoteDataShippingMethodExtensionInterfaceSchema
>

export const QuoteDataShippingMethodInterfaceSchema = Type.Object(
  {
    amount: Type.Number({ description: 'Shipping amount in store currency.' }),
    available: Type.Boolean({
      description: 'The value of the availability flag for the current shipping method.',
    }),
    base_amount: Type.Number({ description: 'Shipping amount in base currency.' }),
    carrier_code: Type.String({ description: 'Shipping carrier code.' }),
    carrier_title: Type.Optional(
      Type.String({ description: 'Shipping carrier title. Otherwise, null.' }),
    ),
    error_message: Type.String({ description: 'Shipping Error message.' }),
    extension_attributes: Type.Optional(QuoteDataShippingMethodExtensionInterfaceSchema),
    method_code: Type.String({ description: 'Shipping method code.' }),
    method_title: Type.Optional(
      Type.String({ description: 'Shipping method title. Otherwise, null.' }),
    ),
    price_excl_tax: Type.Number({ description: 'Shipping price excl tax.' }),
    price_incl_tax: Type.Number({ description: 'Shipping price incl tax.' }),
  },
  { ref: 'quote-data-shipping-method-interface', description: 'Interface ShippingMethodInterface' },
)

export type QuoteDataShippingMethodInterface = Static<typeof QuoteDataShippingMethodInterfaceSchema>

export const QuoteDataTotalsAdditionalDataExtensionInterfaceSchema = Type.Object(
  { gift_messages: Type.Optional(Type.Array(GiftMessageDataMessageInterfaceSchema)) },
  {
    ref: 'quote-data-totals-additional-data-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsAdditionalDataInterface',
  },
)

export type QuoteDataTotalsAdditionalDataExtensionInterface = Static<
  typeof QuoteDataTotalsAdditionalDataExtensionInterfaceSchema
>

export const QuoteDataTotalsAdditionalDataInterfaceSchema = Type.Object(
  {
    custom_attributes: Type.Optional(
      Type.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    extension_attributes: Type.Optional(QuoteDataTotalsAdditionalDataExtensionInterfaceSchema),
  },
  {
    ref: 'quote-data-totals-additional-data-interface',
    description: 'Additional data for totals collection.',
  },
)

export type QuoteDataTotalsAdditionalDataInterface = Static<
  typeof QuoteDataTotalsAdditionalDataInterfaceSchema
>

export const RequisitionListDataRequisitionListExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'requisition-list-data-requisition-list-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListInterface',
  },
)

export type RequisitionListDataRequisitionListExtensionInterface = Static<
  typeof RequisitionListDataRequisitionListExtensionInterfaceSchema
>

export const RequisitionListDataRequisitionListItemExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'requisition-list-data-requisition-list-item-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListItemInterface',
  },
)

export type RequisitionListDataRequisitionListItemExtensionInterface = Static<
  typeof RequisitionListDataRequisitionListItemExtensionInterfaceSchema
>

export const RequisitionListDataRequisitionListItemInterfaceSchema = Type.Object(
  {
    added_at: Type.String({ description: 'Added_at value.' }),
    extension_attributes: Type.Optional(
      RequisitionListDataRequisitionListItemExtensionInterfaceSchema,
    ),
    id: Type.Integer({ description: 'Requisition List ID.' }),
    options: Type.Array(Type.String(), { description: 'Requisition list item options.' }),
    qty: Type.Number({ description: 'Product Qty.' }),
    requisition_list_id: Type.Integer({ description: 'Requisition List ID.' }),
    sku: Type.String({ description: 'Product SKU.' }),
    store_id: Type.Integer({ description: 'Store ID.' }),
  },
  {
    ref: 'requisition-list-data-requisition-list-item-interface',
    description: 'Interface RequisitionListItemInterface',
  },
)

export type RequisitionListDataRequisitionListItemInterface = Static<
  typeof RequisitionListDataRequisitionListItemInterfaceSchema
>

export const RequisitionListDataRequisitionListInterfaceSchema = Type.Object(
  {
    customer_id: Type.Integer({ description: 'Customer ID' }),
    description: Type.String({ description: 'Requisition List Description' }),
    extension_attributes: Type.Optional(RequisitionListDataRequisitionListExtensionInterfaceSchema),
    id: Type.Integer({ description: 'Requisition List ID' }),
    items: Type.Array(RequisitionListDataRequisitionListItemInterfaceSchema, {
      description: 'Requisition List Items',
    }),
    name: Type.String({ description: 'Requisition List Name' }),
    updated_at: Type.String({ description: 'Requisition List Update Time' }),
  },
  {
    ref: 'requisition-list-data-requisition-list-interface',
    description: 'Interface RequisitionListInterface',
  },
)

export type RequisitionListDataRequisitionListInterface = Static<
  typeof RequisitionListDataRequisitionListInterfaceSchema
>

export const RmaDataCommentExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'rma-data-comment-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\CommentInterface',
  },
)

export type RmaDataCommentExtensionInterface = Static<typeof RmaDataCommentExtensionInterfaceSchema>

export const RmaDataCommentInterfaceSchema = Type.Object(
  {
    admin: Type.Boolean({ description: 'Is_admin' }),
    comment: Type.String({ description: 'Comment' }),
    created_at: Type.String({ description: 'Created_at' }),
    custom_attributes: Type.Optional(
      Type.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    customer_notified: Type.Boolean({ description: 'Is_customer_notified' }),
    entity_id: Type.Integer({ description: 'Entity_id' }),
    extension_attributes: Type.Optional(RmaDataCommentExtensionInterfaceSchema),
    rma_entity_id: Type.Integer({ description: 'Rma Id' }),
    status: Type.String({ description: 'Status' }),
    visible_on_front: Type.Boolean({ description: 'Is_visible_on_front' }),
  },
  { ref: 'rma-data-comment-interface', description: 'Interface CommentInterface' },
)

export type RmaDataCommentInterface = Static<typeof RmaDataCommentInterfaceSchema>

export const RmaDataCommentSearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(RmaDataCommentInterfaceSchema, { description: 'Rma Status History list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'rma-data-comment-search-result-interface',
    description: 'Interface CommentSearchResultInterface',
  },
)

export type RmaDataCommentSearchResultInterface = Static<
  typeof RmaDataCommentSearchResultInterfaceSchema
>

export const RmaDataItemExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'rma-data-item-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\ItemInterface',
  },
)

export type RmaDataItemExtensionInterface = Static<typeof RmaDataItemExtensionInterfaceSchema>

export const RmaDataItemInterfaceSchema = Type.Object(
  {
    condition: Type.String({ description: 'Condition' }),
    entity_id: Type.Integer({ description: 'Id' }),
    extension_attributes: Type.Optional(RmaDataItemExtensionInterfaceSchema),
    order_item_id: Type.Integer({ description: 'Order_item_id' }),
    qty_approved: Type.Integer({ description: 'Qty_approved' }),
    qty_authorized: Type.Integer({ description: 'Qty_authorized' }),
    qty_requested: Type.Integer({ description: 'Qty_requested' }),
    qty_returned: Type.Integer({ description: 'Qty_returned' }),
    reason: Type.String({ description: 'Reason' }),
    resolution: Type.String({ description: 'Resolution' }),
    rma_entity_id: Type.Integer({ description: 'RMA id' }),
    status: Type.String({ description: 'Status' }),
  },
  { ref: 'rma-data-item-interface', description: 'Interface CategoryInterface' },
)

export type RmaDataItemInterface = Static<typeof RmaDataItemInterfaceSchema>

export const RmaDataRmaExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'rma-data-rma-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\RmaInterface',
  },
)

export type RmaDataRmaExtensionInterface = Static<typeof RmaDataRmaExtensionInterfaceSchema>

export const RmaDataTrackExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'rma-data-track-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\TrackInterface',
  },
)

export type RmaDataTrackExtensionInterface = Static<typeof RmaDataTrackExtensionInterfaceSchema>

export const RmaDataTrackInterfaceSchema = Type.Object(
  {
    carrier_code: Type.String({ description: 'Carrier code' }),
    carrier_title: Type.String({ description: 'Carrier title' }),
    entity_id: Type.Integer({ description: 'Entity id' }),
    extension_attributes: Type.Optional(RmaDataTrackExtensionInterfaceSchema),
    rma_entity_id: Type.Integer({ description: 'Rma entity id' }),
    track_number: Type.String({ description: 'Track number' }),
  },
  { ref: 'rma-data-track-interface', description: 'Interface TrackInterface' },
)

export type RmaDataTrackInterface = Static<typeof RmaDataTrackInterfaceSchema>

export const RmaDataRmaInterfaceSchema = Type.Object(
  {
    comments: Type.Array(RmaDataCommentInterfaceSchema, { description: 'Comments list' }),
    custom_attributes: Type.Optional(
      Type.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    customer_custom_email: Type.String({ description: 'Customer_custom_email' }),
    customer_id: Type.Integer({ description: 'Customer_id' }),
    date_requested: Type.String({ description: 'Date_requested' }),
    entity_id: Type.Integer({ description: 'Entity_id' }),
    extension_attributes: Type.Optional(RmaDataRmaExtensionInterfaceSchema),
    increment_id: Type.String({ description: 'Entity_id' }),
    items: Type.Array(RmaDataItemInterfaceSchema, { description: 'Items' }),
    order_id: Type.Integer({ description: 'Order_id' }),
    order_increment_id: Type.String({ description: 'Order_increment_id' }),
    status: Type.String({ description: 'Status' }),
    store_id: Type.Integer({ description: 'Store_id' }),
    tracks: Type.Array(RmaDataTrackInterfaceSchema, { description: 'Tracks list' }),
  },
  { ref: 'rma-data-rma-interface', description: 'Interface RmaInterface' },
)

export type RmaDataRmaInterface = Static<typeof RmaDataRmaInterfaceSchema>

export const RmaDataRmaSearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(RmaDataRmaInterfaceSchema, { description: 'Rma list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'rma-data-rma-search-result-interface',
    description: 'Interface RmaSearchResultInterface',
  },
)

export type RmaDataRmaSearchResultInterface = Static<typeof RmaDataRmaSearchResultInterfaceSchema>

export const RmaDataTrackSearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(RmaDataTrackInterfaceSchema, { description: 'Rma list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'rma-data-track-search-result-interface',
    description: 'Interface TrackSearchResultInterface',
  },
)

export type RmaDataTrackSearchResultInterface = Static<
  typeof RmaDataTrackSearchResultInterfaceSchema
>

export const SalesDataCreditmemoCommentCreationExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-creditmemo-comment-creation-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentCreationInterface',
  },
)

export type SalesDataCreditmemoCommentCreationExtensionInterface = Static<
  typeof SalesDataCreditmemoCommentCreationExtensionInterfaceSchema
>

export const SalesDataCreditmemoCommentCreationInterfaceSchema = Type.Object(
  {
    comment: Type.String({ description: 'Comment.' }),
    extension_attributes: Type.Optional(SalesDataCreditmemoCommentCreationExtensionInterfaceSchema),
    is_visible_on_front: Type.Integer({ description: 'Is-visible-on-storefront flag value.' }),
  },
  {
    ref: 'sales-data-creditmemo-comment-creation-interface',
    description: 'Interface CreditmemoCommentCreationInterface',
  },
)

export type SalesDataCreditmemoCommentCreationInterface = Static<
  typeof SalesDataCreditmemoCommentCreationInterfaceSchema
>

export const SalesDataCreditmemoCommentExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-creditmemo-comment-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentInterface',
  },
)

export type SalesDataCreditmemoCommentExtensionInterface = Static<
  typeof SalesDataCreditmemoCommentExtensionInterfaceSchema
>

export const SalesDataCreditmemoCommentInterfaceSchema = Type.Object(
  {
    comment: Type.String({ description: 'Comment.' }),
    created_at: Type.Optional(Type.String({ description: 'Created-at timestamp.' })),
    entity_id: Type.Optional(Type.Integer({ description: 'Credit memo ID.' })),
    extension_attributes: Type.Optional(SalesDataCreditmemoCommentExtensionInterfaceSchema),
    is_customer_notified: Type.Integer({ description: 'Is-customer-notified flag value.' }),
    is_visible_on_front: Type.Integer({ description: 'Is-visible-on-storefront flag value.' }),
    parent_id: Type.Integer({ description: 'Parent ID.' }),
  },
  {
    ref: 'sales-data-creditmemo-comment-interface',
    description:
      'Credit memo comment interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo usually includes comments that detail why the credit memo amount was credited to the customer.',
  },
)

export type SalesDataCreditmemoCommentInterface = Static<
  typeof SalesDataCreditmemoCommentInterfaceSchema
>

export const SalesDataCreditmemoCommentSearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(SalesDataCreditmemoCommentInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'sales-data-creditmemo-comment-search-result-interface',
    description:
      'Credit memo comment search result interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo usually includes comments that detail why the credit memo amount was credited to the customer.',
  },
)

export type SalesDataCreditmemoCommentSearchResultInterface = Static<
  typeof SalesDataCreditmemoCommentSearchResultInterfaceSchema
>

export const SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema = Type.Object(
  { return_to_stock_items: Type.Optional(Type.Array(Type.Integer())) },
  {
    ref: 'sales-data-creditmemo-creation-arguments-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCreationArgumentsInterface',
  },
)

export type SalesDataCreditmemoCreationArgumentsExtensionInterface = Static<
  typeof SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataCreditmemoCreationArgumentsInterfaceSchema = Type.Object(
  {
    adjustment_negative: Type.Optional(
      Type.Number({ description: 'Credit memo negative adjustment.' }),
    ),
    adjustment_positive: Type.Optional(
      Type.Number({ description: 'Credit memo positive adjustment.' }),
    ),
    extension_attributes: Type.Optional(
      SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema,
    ),
    shipping_amount: Type.Optional(Type.Number({ description: 'Credit memo shipping amount.' })),
  },
  {
    ref: 'sales-data-creditmemo-creation-arguments-interface',
    description: 'Interface CreditmemoCreationArgumentsInterface',
  },
)

export type SalesDataCreditmemoCreationArgumentsInterface = Static<
  typeof SalesDataCreditmemoCreationArgumentsInterfaceSchema
>

export const SalesDataCreditmemoExtensionInterfaceSchema = Type.Object(
  {
    base_customer_balance_amount: Type.Optional(Type.Number()),
    base_gift_cards_amount: Type.Optional(Type.Number()),
    customer_balance_amount: Type.Optional(Type.Number()),
    gift_cards_amount: Type.Optional(Type.Number()),
    gw_base_price: Type.Optional(Type.String()),
    gw_base_tax_amount: Type.Optional(Type.String()),
    gw_card_base_price: Type.Optional(Type.String()),
    gw_card_base_tax_amount: Type.Optional(Type.String()),
    gw_card_price: Type.Optional(Type.String()),
    gw_card_tax_amount: Type.Optional(Type.String()),
    gw_items_base_price: Type.Optional(Type.String()),
    gw_items_base_tax_amount: Type.Optional(Type.String()),
    gw_items_price: Type.Optional(Type.String()),
    gw_items_tax_amount: Type.Optional(Type.String()),
    gw_price: Type.Optional(Type.String()),
    gw_tax_amount: Type.Optional(Type.String()),
  },
  {
    ref: 'sales-data-creditmemo-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoInterface',
  },
)

export type SalesDataCreditmemoExtensionInterface = Static<
  typeof SalesDataCreditmemoExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemExtensionInterfaceSchema = Type.Object(
  {
    invoice_text_codes: Type.Optional(Type.Array(Type.String())),
    tax_codes: Type.Optional(Type.Array(Type.String())),
    vertex_tax_codes: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'sales-data-creditmemo-item-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemInterface',
  },
)

export type SalesDataCreditmemoItemExtensionInterface = Static<
  typeof SalesDataCreditmemoItemExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemInterfaceSchema = Type.Object(
  {
    additional_data: Type.Optional(Type.String({ description: 'Additional data.' })),
    base_cost: Type.Number({ description: 'The base cost for a credit memo item.' }),
    base_discount_amount: Type.Optional(
      Type.Number({ description: 'The base discount amount for a credit memo item.' }),
    ),
    base_discount_tax_compensation_amount: Type.Optional(
      Type.Number({
        description: 'The base discount tax compensation amount for a credit memo item.',
      }),
    ),
    base_price: Type.Number({ description: 'The base price for a credit memo item.' }),
    base_price_incl_tax: Type.Optional(Type.Number({ description: 'Base price including tax.' })),
    base_row_total: Type.Optional(Type.Number({ description: 'Base row total.' })),
    base_row_total_incl_tax: Type.Optional(
      Type.Number({ description: 'Base row total including tax.' }),
    ),
    base_tax_amount: Type.Optional(Type.Number({ description: 'Base tax amount.' })),
    base_weee_tax_applied_amount: Type.Optional(
      Type.Number({ description: 'Base WEEE tax applied amount.' }),
    ),
    base_weee_tax_applied_row_amnt: Type.Optional(
      Type.Number({ description: 'Base WEEE tax applied row amount.' }),
    ),
    base_weee_tax_disposition: Type.Optional(
      Type.Number({ description: 'Base WEEE tax disposition.' }),
    ),
    base_weee_tax_row_disposition: Type.Optional(
      Type.Number({ description: 'Base WEEE tax row disposition.' }),
    ),
    description: Type.Optional(Type.String({ description: 'Description.' })),
    discount_amount: Type.Optional(Type.Number({ description: 'Discount amount.' })),
    discount_tax_compensation_amount: Type.Optional(
      Type.Number({ description: 'Discount tax compensation amount.' }),
    ),
    entity_id: Type.Integer({ description: 'Credit memo item ID.' }),
    extension_attributes: Type.Optional(SalesDataCreditmemoItemExtensionInterfaceSchema),
    name: Type.Optional(Type.String({ description: 'Name.' })),
    order_item_id: Type.Integer({ description: 'Order item ID.' }),
    parent_id: Type.Optional(Type.Integer({ description: 'Parent ID.' })),
    price: Type.Optional(Type.Number({ description: 'Price.' })),
    price_incl_tax: Type.Optional(Type.Number({ description: 'Price including tax.' })),
    product_id: Type.Optional(Type.Integer({ description: 'Product ID.' })),
    qty: Type.Number({ description: 'Quantity.' }),
    row_total: Type.Optional(Type.Number({ description: 'Row total.' })),
    row_total_incl_tax: Type.Optional(Type.Number({ description: 'Row total including tax.' })),
    sku: Type.Optional(Type.String({ description: 'SKU.' })),
    tax_amount: Type.Optional(Type.Number({ description: 'Tax amount.' })),
    weee_tax_applied: Type.Optional(Type.String({ description: 'WEEE tax applied.' })),
    weee_tax_applied_amount: Type.Optional(
      Type.Number({ description: 'WEEE tax applied amount.' }),
    ),
    weee_tax_applied_row_amount: Type.Optional(
      Type.Number({ description: 'WEEE tax applied row amount.' }),
    ),
    weee_tax_disposition: Type.Optional(Type.Number({ description: 'WEEE tax disposition.' })),
    weee_tax_row_disposition: Type.Optional(
      Type.Number({ description: 'WEEE tax row disposition.' }),
    ),
  },
  {
    ref: 'sales-data-creditmemo-item-interface',
    description:
      'Credit memo item interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo item is an invoiced item for which a merchant creates a credit memo.',
  },
)

export type SalesDataCreditmemoItemInterface = Static<typeof SalesDataCreditmemoItemInterfaceSchema>

export const SalesDataCreditmemoInterfaceSchema = Type.Object(
  {
    adjustment: Type.Optional(Type.Number({ description: 'Credit memo adjustment.' })),
    adjustment_negative: Type.Optional(
      Type.Number({ description: 'Credit memo negative adjustment.' }),
    ),
    adjustment_positive: Type.Optional(
      Type.Number({ description: 'Credit memo positive adjustment.' }),
    ),
    base_adjustment: Type.Optional(Type.Number({ description: 'Credit memo base adjustment.' })),
    base_adjustment_negative: Type.Optional(
      Type.Number({ description: 'Credit memo negative base adjustment.' }),
    ),
    base_adjustment_positive: Type.Optional(
      Type.Number({ description: 'Credit memo positive base adjustment.' }),
    ),
    base_currency_code: Type.Optional(
      Type.String({ description: 'Credit memo base currency code.' }),
    ),
    base_discount_amount: Type.Optional(
      Type.Number({ description: 'Credit memo base discount amount.' }),
    ),
    base_discount_tax_compensation_amount: Type.Optional(
      Type.Number({ description: 'Credit memo base discount tax compensation amount.' }),
    ),
    base_grand_total: Type.Optional(Type.Number({ description: 'Credit memo base grand total.' })),
    base_shipping_amount: Type.Optional(
      Type.Number({ description: 'Credit memo base shipping amount.' }),
    ),
    base_shipping_discount_tax_compensation_amnt: Type.Optional(
      Type.Number({ description: 'Credit memo base shipping discount tax compensation amount.' }),
    ),
    base_shipping_incl_tax: Type.Optional(
      Type.Number({ description: 'Credit memo base shipping including tax.' }),
    ),
    base_shipping_tax_amount: Type.Optional(
      Type.Number({ description: 'Credit memo base shipping tax amount.' }),
    ),
    base_subtotal: Type.Optional(Type.Number({ description: 'Credit memo base subtotal.' })),
    base_subtotal_incl_tax: Type.Optional(
      Type.Number({ description: 'Credit memo base subtotal including tax.' }),
    ),
    base_tax_amount: Type.Optional(Type.Number({ description: 'Credit memo base tax amount.' })),
    base_to_global_rate: Type.Optional(
      Type.Number({ description: 'Credit memo base-to-global rate.' }),
    ),
    base_to_order_rate: Type.Optional(
      Type.Number({ description: 'Credit memo base-to-order rate.' }),
    ),
    billing_address_id: Type.Optional(
      Type.Integer({ description: 'Credit memo billing address ID.' }),
    ),
    comments: Type.Optional(
      Type.Array(SalesDataCreditmemoCommentInterfaceSchema, {
        description: 'Array of any credit memo comments. Otherwise, null.',
      }),
    ),
    created_at: Type.Optional(Type.String({ description: 'Credit memo created-at timestamp.' })),
    creditmemo_status: Type.Optional(Type.Integer({ description: 'Credit memo status.' })),
    discount_amount: Type.Optional(Type.Number({ description: 'Credit memo discount amount.' })),
    discount_description: Type.Optional(
      Type.String({ description: 'Credit memo discount description.' }),
    ),
    discount_tax_compensation_amount: Type.Optional(
      Type.Number({ description: 'Credit memo discount tax compensation amount.' }),
    ),
    email_sent: Type.Optional(Type.Integer({ description: 'Credit memo email sent flag value.' })),
    entity_id: Type.Optional(Type.Integer({ description: 'Credit memo ID.' })),
    extension_attributes: Type.Optional(SalesDataCreditmemoExtensionInterfaceSchema),
    global_currency_code: Type.Optional(
      Type.String({ description: 'Credit memo global currency code.' }),
    ),
    grand_total: Type.Optional(Type.Number({ description: 'Credit memo grand total.' })),
    increment_id: Type.Optional(Type.String({ description: 'Credit memo increment ID.' })),
    invoice_id: Type.Optional(Type.Integer({ description: 'Credit memo invoice ID.' })),
    items: Type.Array(SalesDataCreditmemoItemInterfaceSchema, {
      description: 'Array of credit memo items.',
    }),
    order_currency_code: Type.Optional(
      Type.String({ description: 'Credit memo order currency code.' }),
    ),
    order_id: Type.Integer({ description: 'Credit memo order ID.' }),
    shipping_address_id: Type.Optional(
      Type.Integer({ description: 'Credit memo shipping address ID.' }),
    ),
    shipping_amount: Type.Optional(Type.Number({ description: 'Credit memo shipping amount.' })),
    shipping_discount_tax_compensation_amount: Type.Optional(
      Type.Number({ description: 'Credit memo shipping discount tax compensation amount.' }),
    ),
    shipping_incl_tax: Type.Optional(
      Type.Number({ description: 'Credit memo shipping including tax.' }),
    ),
    shipping_tax_amount: Type.Optional(
      Type.Number({ description: 'Credit memo shipping tax amount.' }),
    ),
    state: Type.Optional(Type.Integer({ description: 'Credit memo state.' })),
    store_currency_code: Type.Optional(
      Type.String({ description: 'Credit memo store currency code.' }),
    ),
    store_id: Type.Optional(Type.Integer({ description: 'Credit memo store ID.' })),
    store_to_base_rate: Type.Optional(
      Type.Number({ description: 'Credit memo store-to-base rate.' }),
    ),
    store_to_order_rate: Type.Optional(
      Type.Number({ description: 'Credit memo store-to-order rate.' }),
    ),
    subtotal: Type.Optional(Type.Number({ description: 'Credit memo subtotal.' })),
    subtotal_incl_tax: Type.Optional(
      Type.Number({ description: 'Credit memo subtotal including tax.' }),
    ),
    tax_amount: Type.Optional(Type.Number({ description: 'Credit memo tax amount.' })),
    transaction_id: Type.Optional(Type.String({ description: 'Credit memo transaction ID.' })),
    updated_at: Type.Optional(Type.String({ description: 'Credit memo updated-at timestamp.' })),
  },
  {
    ref: 'sales-data-creditmemo-interface',
    description:
      'Credit memo interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
  },
)

export type SalesDataCreditmemoInterface = Static<typeof SalesDataCreditmemoInterfaceSchema>

export const SalesDataCreditmemoItemCreationExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-creditmemo-item-creation-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemCreationInterface',
  },
)

export type SalesDataCreditmemoItemCreationExtensionInterface = Static<
  typeof SalesDataCreditmemoItemCreationExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemCreationInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(SalesDataCreditmemoItemCreationExtensionInterfaceSchema),
    order_item_id: Type.Integer({ description: 'Order item ID.' }),
    qty: Type.Number({ description: 'Quantity.' }),
  },
  {
    ref: 'sales-data-creditmemo-item-creation-interface',
    description: 'Interface CreditmemoItemCreationInterface',
  },
)

export type SalesDataCreditmemoItemCreationInterface = Static<
  typeof SalesDataCreditmemoItemCreationInterfaceSchema
>

export const SalesDataCreditmemoSearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(SalesDataCreditmemoInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'sales-data-creditmemo-search-result-interface',
    description:
      'Credit memo search result interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
  },
)

export type SalesDataCreditmemoSearchResultInterface = Static<
  typeof SalesDataCreditmemoSearchResultInterfaceSchema
>

export const SalesDataInvoiceCommentCreationExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-invoice-comment-creation-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentCreationInterface',
  },
)

export type SalesDataInvoiceCommentCreationExtensionInterface = Static<
  typeof SalesDataInvoiceCommentCreationExtensionInterfaceSchema
>

export const SalesDataInvoiceCommentCreationInterfaceSchema = Type.Object(
  {
    comment: Type.String({ description: 'Comment.' }),
    extension_attributes: Type.Optional(SalesDataInvoiceCommentCreationExtensionInterfaceSchema),
    is_visible_on_front: Type.Integer({ description: 'Is-visible-on-storefront flag value.' }),
  },
  {
    ref: 'sales-data-invoice-comment-creation-interface',
    description: 'Interface InvoiceCommentCreationInterface',
  },
)

export type SalesDataInvoiceCommentCreationInterface = Static<
  typeof SalesDataInvoiceCommentCreationInterfaceSchema
>

export const SalesDataInvoiceCommentExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-invoice-comment-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentInterface',
  },
)

export type SalesDataInvoiceCommentExtensionInterface = Static<
  typeof SalesDataInvoiceCommentExtensionInterfaceSchema
>

export const SalesDataInvoiceCommentInterfaceSchema = Type.Object(
  {
    comment: Type.String({ description: 'Comment.' }),
    created_at: Type.Optional(Type.String({ description: 'Created-at timestamp.' })),
    entity_id: Type.Optional(Type.Integer({ description: 'Invoice ID.' })),
    extension_attributes: Type.Optional(SalesDataInvoiceCommentExtensionInterfaceSchema),
    is_customer_notified: Type.Integer({ description: 'Is-customer-notified flag value.' }),
    is_visible_on_front: Type.Integer({ description: 'Is-visible-on-storefront flag value.' }),
    parent_id: Type.Integer({ description: 'Parent ID.' }),
  },
  {
    ref: 'sales-data-invoice-comment-interface',
    description:
      'Invoice comment interface. An invoice is a record of the receipt of payment for an order. An invoice can include comments that detail the invoice history.',
  },
)

export type SalesDataInvoiceCommentInterface = Static<typeof SalesDataInvoiceCommentInterfaceSchema>

export const SalesDataInvoiceCommentSearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(SalesDataInvoiceCommentInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'sales-data-invoice-comment-search-result-interface',
    description:
      'Invoice comment search result interface. An invoice is a record of the receipt of payment for an order. An invoice can include comments that detail the invoice history.',
  },
)

export type SalesDataInvoiceCommentSearchResultInterface = Static<
  typeof SalesDataInvoiceCommentSearchResultInterfaceSchema
>

export const SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-invoice-creation-arguments-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCreationArgumentsInterface',
  },
)

export type SalesDataInvoiceCreationArgumentsExtensionInterface = Static<
  typeof SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataInvoiceCreationArgumentsInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema),
  },
  {
    ref: 'sales-data-invoice-creation-arguments-interface',
    description: 'Interface for creation arguments for Invoice.',
  },
)

export type SalesDataInvoiceCreationArgumentsInterface = Static<
  typeof SalesDataInvoiceCreationArgumentsInterfaceSchema
>

export const SalesDataOrderAddressExtensionInterfaceSchema = Type.Object(
  { checkout_fields: Type.Optional(Type.Array(FrameworkAttributeInterfaceSchema)) },
  {
    ref: 'sales-data-order-address-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderAddressInterface',
  },
)

export type SalesDataOrderAddressExtensionInterface = Static<
  typeof SalesDataOrderAddressExtensionInterfaceSchema
>

export const SalesDataOrderAddressInterfaceSchema = Type.Object(
  {
    address_type: Type.String({ description: 'Address type.' }),
    city: Type.String({ description: 'City.' }),
    company: Type.Optional(Type.String({ description: 'Company.' })),
    country_id: Type.String({ description: 'Country ID.' }),
    customer_address_id: Type.Optional(Type.Integer({ description: 'Country address ID.' })),
    customer_id: Type.Optional(Type.Integer({ description: 'Customer ID.' })),
    email: Type.Optional(Type.String({ description: 'Email address.' })),
    entity_id: Type.Optional(Type.Integer({ description: 'Order address ID.' })),
    extension_attributes: Type.Optional(SalesDataOrderAddressExtensionInterfaceSchema),
    fax: Type.Optional(Type.String({ description: 'Fax number.' })),
    firstname: Type.String({ description: 'First name.' }),
    lastname: Type.String({ description: 'Last name.' }),
    middlename: Type.Optional(Type.String({ description: 'Middle name.' })),
    parent_id: Type.Optional(Type.Integer({ description: 'Parent ID.' })),
    postcode: Type.String({ description: 'Postal code.' }),
    prefix: Type.Optional(Type.String({ description: 'Prefix.' })),
    region: Type.Optional(Type.String({ description: 'Region.' })),
    region_code: Type.Optional(Type.String({ description: 'Region code.' })),
    region_id: Type.Optional(Type.Integer({ description: 'Region ID.' })),
    street: Type.Optional(
      Type.Array(Type.String(), { description: 'Array of any street values. Otherwise, null.' }),
    ),
    suffix: Type.Optional(Type.String({ description: 'Suffix.' })),
    telephone: Type.String({ description: 'Telephone number.' }),
    vat_id: Type.Optional(Type.String({ description: 'VAT ID.' })),
    vat_is_valid: Type.Optional(Type.Integer({ description: 'VAT-is-valid flag value.' })),
    vat_request_date: Type.Optional(Type.String({ description: 'VAT request date.' })),
    vat_request_id: Type.Optional(Type.String({ description: 'VAT request ID.' })),
    vat_request_success: Type.Optional(
      Type.Integer({ description: 'VAT-request-success flag value.' }),
    ),
  },
  {
    ref: 'sales-data-order-address-interface',
    description:
      'Order address interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  },
)

export type SalesDataOrderAddressInterface = Static<typeof SalesDataOrderAddressInterfaceSchema>

export const TaxDataAppliedTaxRateExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'tax-data-applied-tax-rate-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\AppliedTaxRateInterface',
  },
)

export type TaxDataAppliedTaxRateExtensionInterface = Static<
  typeof TaxDataAppliedTaxRateExtensionInterfaceSchema
>

export const TaxDataAppliedTaxRateInterfaceSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'Code' })),
    extension_attributes: Type.Optional(TaxDataAppliedTaxRateExtensionInterfaceSchema),
    percent: Type.Optional(Type.Number({ description: 'Tax Percent' })),
    title: Type.Optional(Type.String({ description: 'Title' })),
  },
  { ref: 'tax-data-applied-tax-rate-interface', description: 'Applied tax rate interface.' },
)

export type TaxDataAppliedTaxRateInterface = Static<typeof TaxDataAppliedTaxRateInterfaceSchema>

export const TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema = Type.Object(
  { rates: Type.Optional(Type.Array(TaxDataAppliedTaxRateInterfaceSchema)) },
  {
    ref: 'tax-data-order-tax-details-applied-tax-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsAppliedTaxInterface',
  },
)

export type TaxDataOrderTaxDetailsAppliedTaxExtensionInterface = Static<
  typeof TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema
>

export const TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema = Type.Object(
  {
    amount: Type.Number({ description: 'Tax amount' }),
    base_amount: Type.Number({ description: 'Tax amount in base currency' }),
    code: Type.Optional(Type.String({ description: 'Code' })),
    extension_attributes: Type.Optional(TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema),
    percent: Type.Optional(Type.Number({ description: 'Tax Percent' })),
    title: Type.Optional(Type.String({ description: 'Title' })),
  },
  {
    ref: 'tax-data-order-tax-details-applied-tax-interface',
    description: 'Interface OrderTaxDetailsAppliedTaxInterface',
  },
)

export type TaxDataOrderTaxDetailsAppliedTaxInterface = Static<
  typeof TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema
>

export const TaxDataOrderTaxDetailsItemExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'tax-data-order-tax-details-item-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsItemInterface',
  },
)

export type TaxDataOrderTaxDetailsItemExtensionInterface = Static<
  typeof TaxDataOrderTaxDetailsItemExtensionInterfaceSchema
>

export const TaxDataOrderTaxDetailsItemInterfaceSchema = Type.Object(
  {
    applied_taxes: Type.Optional(
      Type.Array(TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema, { description: 'Applied taxes' }),
    ),
    associated_item_id: Type.Optional(
      Type.Integer({
        description:
          'Associated item id if this item is associated with another item, null otherwise',
      }),
    ),
    extension_attributes: Type.Optional(TaxDataOrderTaxDetailsItemExtensionInterfaceSchema),
    item_id: Type.Optional(Type.Integer({ description: 'Item id if this item is a product' })),
    type: Type.Optional(
      Type.String({ description: 'Type (shipping, product, weee, gift wrapping, etc)' }),
    ),
  },
  {
    ref: 'tax-data-order-tax-details-item-interface',
    description: 'Interface OrderTaxDetailsItemInterface',
  },
)

export type TaxDataOrderTaxDetailsItemInterface = Static<
  typeof TaxDataOrderTaxDetailsItemInterfaceSchema
>

export const SalesDataShippingAssignmentExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-shipping-assignment-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingAssignmentInterface',
  },
)

export type SalesDataShippingAssignmentExtensionInterface = Static<
  typeof SalesDataShippingAssignmentExtensionInterfaceSchema
>

export const SalesDataOrderItemExtensionInterfaceSchema = Type.Object(
  {
    gift_message: Type.Optional(GiftMessageDataMessageInterfaceSchema),
    gw_base_price: Type.Optional(Type.String()),
    gw_base_price_invoiced: Type.Optional(Type.String()),
    gw_base_price_refunded: Type.Optional(Type.String()),
    gw_base_tax_amount: Type.Optional(Type.String()),
    gw_base_tax_amount_invoiced: Type.Optional(Type.String()),
    gw_base_tax_amount_refunded: Type.Optional(Type.String()),
    gw_id: Type.Optional(Type.String()),
    gw_price: Type.Optional(Type.String()),
    gw_price_invoiced: Type.Optional(Type.String()),
    gw_price_refunded: Type.Optional(Type.String()),
    gw_tax_amount: Type.Optional(Type.String()),
    gw_tax_amount_invoiced: Type.Optional(Type.String()),
    gw_tax_amount_refunded: Type.Optional(Type.String()),
    invoice_text_codes: Type.Optional(Type.Array(Type.String())),
    tax_codes: Type.Optional(Type.Array(Type.String())),
    vertex_tax_codes: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'sales-data-order-item-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderItemInterface',
  },
)

export type SalesDataOrderItemExtensionInterface = Static<
  typeof SalesDataOrderItemExtensionInterfaceSchema
>

export const SalesDataOrderItemInterfaceSchema = Type.Cyclic(
  {
    SalesDataOrderItemInterfaceSchema: Type.Object(
      {
        additional_data: Type.Optional(Type.String({ description: 'Additional data.' })),
        amount_refunded: Type.Optional(Type.Number({ description: 'Amount refunded.' })),
        applied_rule_ids: Type.Optional(Type.String({ description: 'Applied rule IDs.' })),
        base_amount_refunded: Type.Optional(Type.Number({ description: 'Base amount refunded.' })),
        base_cost: Type.Optional(Type.Number({ description: 'Base cost.' })),
        base_discount_amount: Type.Optional(Type.Number({ description: 'Base discount amount.' })),
        base_discount_invoiced: Type.Optional(
          Type.Number({ description: 'Base discount invoiced.' }),
        ),
        base_discount_refunded: Type.Optional(
          Type.Number({ description: 'Base discount refunded.' }),
        ),
        base_discount_tax_compensation_amount: Type.Optional(
          Type.Number({ description: 'Base discount tax compensation amount.' }),
        ),
        base_discount_tax_compensation_invoiced: Type.Optional(
          Type.Number({ description: 'Base discount tax compensation invoiced.' }),
        ),
        base_discount_tax_compensation_refunded: Type.Optional(
          Type.Number({ description: 'Base discount tax compensation refunded.' }),
        ),
        base_original_price: Type.Optional(Type.Number({ description: 'Base original price.' })),
        base_price: Type.Optional(Type.Number({ description: 'Base price.' })),
        base_price_incl_tax: Type.Optional(
          Type.Number({ description: 'Base price including tax.' }),
        ),
        base_row_invoiced: Type.Optional(Type.Number({ description: 'Base row invoiced.' })),
        base_row_total: Type.Optional(Type.Number({ description: 'Base row total.' })),
        base_row_total_incl_tax: Type.Optional(
          Type.Number({ description: 'Base row total including tax.' }),
        ),
        base_tax_amount: Type.Optional(Type.Number({ description: 'Base tax amount.' })),
        base_tax_before_discount: Type.Optional(
          Type.Number({ description: 'Base tax before discount.' }),
        ),
        base_tax_invoiced: Type.Optional(Type.Number({ description: 'Base tax invoiced.' })),
        base_tax_refunded: Type.Optional(Type.Number({ description: 'Base tax refunded.' })),
        base_weee_tax_applied_amount: Type.Optional(
          Type.Number({ description: 'Base WEEE tax applied amount.' }),
        ),
        base_weee_tax_applied_row_amnt: Type.Optional(
          Type.Number({ description: 'Base WEEE tax applied row amount.' }),
        ),
        base_weee_tax_disposition: Type.Optional(
          Type.Number({ description: 'Base WEEE tax disposition.' }),
        ),
        base_weee_tax_row_disposition: Type.Optional(
          Type.Number({ description: 'Base WEEE tax row disposition.' }),
        ),
        created_at: Type.Optional(Type.String({ description: 'Created-at timestamp.' })),
        description: Type.Optional(Type.String({ description: 'Description.' })),
        discount_amount: Type.Optional(Type.Number({ description: 'Discount amount.' })),
        discount_invoiced: Type.Optional(Type.Number({ description: 'Discount invoiced.' })),
        discount_percent: Type.Optional(Type.Number({ description: 'Discount percent.' })),
        discount_refunded: Type.Optional(Type.Number({ description: 'Discount refunded.' })),
        discount_tax_compensation_amount: Type.Optional(
          Type.Number({ description: 'Discount tax compensation amount.' }),
        ),
        discount_tax_compensation_canceled: Type.Optional(
          Type.Number({ description: 'Discount tax compensation canceled.' }),
        ),
        discount_tax_compensation_invoiced: Type.Optional(
          Type.Number({ description: 'Discount tax compensation invoiced.' }),
        ),
        discount_tax_compensation_refunded: Type.Optional(
          Type.Number({ description: 'Discount tax compensation refunded.' }),
        ),
        event_id: Type.Optional(Type.Integer({ description: 'Event ID.' })),
        ext_order_item_id: Type.Optional(Type.String({ description: 'External order item ID.' })),
        extension_attributes: Type.Optional(SalesDataOrderItemExtensionInterfaceSchema),
        free_shipping: Type.Optional(Type.Integer({ description: 'Free-shipping flag value.' })),
        gw_base_price: Type.Optional(Type.Number({ description: 'GW base price.' })),
        gw_base_price_invoiced: Type.Optional(
          Type.Number({ description: 'GW base price invoiced.' }),
        ),
        gw_base_price_refunded: Type.Optional(
          Type.Number({ description: 'GW base price refunded.' }),
        ),
        gw_base_tax_amount: Type.Optional(Type.Number({ description: 'GW base tax amount.' })),
        gw_base_tax_amount_invoiced: Type.Optional(
          Type.Number({ description: 'GW base tax amount invoiced.' }),
        ),
        gw_base_tax_amount_refunded: Type.Optional(
          Type.Number({ description: 'GW base tax amount refunded.' }),
        ),
        gw_id: Type.Optional(Type.Integer({ description: 'GW ID.' })),
        gw_price: Type.Optional(Type.Number({ description: 'GW price.' })),
        gw_price_invoiced: Type.Optional(Type.Number({ description: 'GW price invoiced.' })),
        gw_price_refunded: Type.Optional(Type.Number({ description: 'GW price refunded.' })),
        gw_tax_amount: Type.Optional(Type.Number({ description: 'GW tax amount.' })),
        gw_tax_amount_invoiced: Type.Optional(
          Type.Number({ description: 'GW tax amount invoiced.' }),
        ),
        gw_tax_amount_refunded: Type.Optional(
          Type.Number({ description: 'GW tax amount refunded.' }),
        ),
        is_qty_decimal: Type.Optional(
          Type.Integer({ description: 'Is-quantity-decimal flag value.' }),
        ),
        is_virtual: Type.Optional(Type.Integer({ description: 'Is-virtual flag value.' })),
        item_id: Type.Optional(Type.Integer({ description: 'Item ID.' })),
        locked_do_invoice: Type.Optional(
          Type.Integer({ description: 'Locked DO invoice flag value.' }),
        ),
        locked_do_ship: Type.Optional(Type.Integer({ description: 'Locked DO ship flag value.' })),
        name: Type.Optional(Type.String({ description: 'Name.' })),
        no_discount: Type.Optional(Type.Integer({ description: 'No-discount flag value.' })),
        order_id: Type.Optional(Type.Integer({ description: 'Order ID.' })),
        original_price: Type.Optional(Type.Number({ description: 'Original price.' })),
        parent_item: Type.Optional(Type.Ref('SalesDataOrderItemInterfaceSchema')),
        parent_item_id: Type.Optional(Type.Integer({ description: 'Parent item ID.' })),
        price: Type.Optional(Type.Number({ description: 'Price.' })),
        price_incl_tax: Type.Optional(Type.Number({ description: 'Price including tax.' })),
        product_id: Type.Optional(Type.Integer({ description: 'Product ID.' })),
        product_option: Type.Optional(CatalogDataProductOptionInterfaceSchema),
        product_type: Type.Optional(Type.String({ description: 'Product type.' })),
        qty_backordered: Type.Optional(Type.Number({ description: 'Quantity backordered.' })),
        qty_canceled: Type.Optional(Type.Number({ description: 'Quantity canceled.' })),
        qty_invoiced: Type.Optional(Type.Number({ description: 'Quantity invoiced.' })),
        qty_ordered: Type.Optional(Type.Number({ description: 'Quantity ordered.' })),
        qty_refunded: Type.Optional(Type.Number({ description: 'Quantity refunded.' })),
        qty_returned: Type.Optional(Type.Number({ description: 'Quantity returned.' })),
        qty_shipped: Type.Optional(Type.Number({ description: 'Quantity shipped.' })),
        quote_item_id: Type.Optional(Type.Integer({ description: 'Quote item ID.' })),
        row_invoiced: Type.Optional(Type.Number({ description: 'Row invoiced.' })),
        row_total: Type.Optional(Type.Number({ description: 'Row total.' })),
        row_total_incl_tax: Type.Optional(Type.Number({ description: 'Row total including tax.' })),
        row_weight: Type.Optional(Type.Number({ description: 'Row weight.' })),
        sku: Type.String({ description: 'SKU.' }),
        store_id: Type.Optional(Type.Integer({ description: 'Store ID.' })),
        tax_amount: Type.Optional(Type.Number({ description: 'Tax amount.' })),
        tax_before_discount: Type.Optional(Type.Number({ description: 'Tax before discount.' })),
        tax_canceled: Type.Optional(Type.Number({ description: 'Tax canceled.' })),
        tax_invoiced: Type.Optional(Type.Number({ description: 'Tax invoiced.' })),
        tax_percent: Type.Optional(Type.Number({ description: 'Tax percent.' })),
        tax_refunded: Type.Optional(Type.Number({ description: 'Tax refunded.' })),
        updated_at: Type.Optional(Type.String({ description: 'Updated-at timestamp.' })),
        weee_tax_applied: Type.Optional(Type.String({ description: 'WEEE tax applied.' })),
        weee_tax_applied_amount: Type.Optional(
          Type.Number({ description: 'WEEE tax applied amount.' }),
        ),
        weee_tax_applied_row_amount: Type.Optional(
          Type.Number({ description: 'WEEE tax applied row amount.' }),
        ),
        weee_tax_disposition: Type.Optional(Type.Number({ description: 'WEEE tax disposition.' })),
        weee_tax_row_disposition: Type.Optional(
          Type.Number({ description: 'WEEE tax row disposition.' }),
        ),
        weight: Type.Optional(Type.Number({ description: 'Weight.' })),
      },
      {
        description:
          'Order item interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
      },
    ),
  },
  'SalesDataOrderItemInterfaceSchema',
  { ref: 'sales-data-order-item-interface' },
)

export type SalesDataOrderItemInterface = Static<typeof SalesDataOrderItemInterfaceSchema>

export const TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema = Type.Object(
  {
    city: Type.String(),
    collection_point_id: Type.String(),
    country: Type.String(),
    name: Type.String(),
    postcode: Type.String(),
    recipient_address_id: Type.Integer(),
    region: Type.String(),
    street: Type.Array(Type.String()),
  },
  {
    ref: 'temando-shipping-data-collection-point-order-collection-point-interface',
    description: 'Temando Order Collection Point Interface – Order Details/Fulfillment',
  },
)

export type TemandoShippingDataCollectionPointOrderCollectionPointInterface = Static<
  typeof TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema
>

export const TemandoShippingDataOrderShippingExperienceInterfaceSchema = Type.Object(
  { code: Type.String(), cost: Type.Number(), label: Type.String() },
  {
    ref: 'temando-shipping-data-order-shipping-experience-interface',
    description:
      'Temando Shipping Experience Interface Local representation of a shipping rate in checkout. A set of shipping experiences is the result of creating an order at the Temando platform. (!) Needs to reside in Api namespace because selected shipping experience is exposed to public as a ShippingInterface extension attribute.',
  },
)

export type TemandoShippingDataOrderShippingExperienceInterface = Static<
  typeof TemandoShippingDataOrderShippingExperienceInterfaceSchema
>

export const SalesDataShippingExtensionInterfaceSchema = Type.Object(
  {
    collection_point: Type.Optional(
      TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema,
    ),
    ext_order_id: Type.Optional(Type.String()),
    shipping_experience: Type.Optional(TemandoShippingDataOrderShippingExperienceInterfaceSchema),
  },
  {
    ref: 'sales-data-shipping-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingInterface',
  },
)

export type SalesDataShippingExtensionInterface = Static<
  typeof SalesDataShippingExtensionInterfaceSchema
>

export const SalesDataTotalExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-total-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TotalInterface',
  },
)

export type SalesDataTotalExtensionInterface = Static<typeof SalesDataTotalExtensionInterfaceSchema>

export const SalesDataTotalInterfaceSchema = Type.Object(
  {
    base_shipping_amount: Type.Optional(Type.Number({ description: 'Base shipping amount.' })),
    base_shipping_canceled: Type.Optional(Type.Number({ description: 'Base shipping canceled.' })),
    base_shipping_discount_amount: Type.Optional(
      Type.Number({ description: 'Base shipping discount amount.' }),
    ),
    base_shipping_discount_tax_compensation_amnt: Type.Optional(
      Type.Number({ description: 'Base shipping discount tax compensation amount.' }),
    ),
    base_shipping_incl_tax: Type.Optional(
      Type.Number({ description: 'Base shipping including tax.' }),
    ),
    base_shipping_invoiced: Type.Optional(Type.Number({ description: 'Base shipping invoiced.' })),
    base_shipping_refunded: Type.Optional(Type.Number({ description: 'Base shipping refunded.' })),
    base_shipping_tax_amount: Type.Optional(
      Type.Number({ description: 'Base shipping tax amount.' }),
    ),
    base_shipping_tax_refunded: Type.Optional(
      Type.Number({ description: 'Base shipping tax refunded.' }),
    ),
    extension_attributes: Type.Optional(SalesDataTotalExtensionInterfaceSchema),
    shipping_amount: Type.Optional(Type.Number({ description: 'Shipping amount.' })),
    shipping_canceled: Type.Optional(Type.Number({ description: 'Shipping canceled amount.' })),
    shipping_discount_amount: Type.Optional(
      Type.Number({ description: 'Shipping discount amount.' }),
    ),
    shipping_discount_tax_compensation_amount: Type.Optional(
      Type.Number({ description: 'Shipping discount tax compensation amount.' }),
    ),
    shipping_incl_tax: Type.Optional(
      Type.Number({ description: 'Shipping including tax amount.' }),
    ),
    shipping_invoiced: Type.Optional(Type.Number({ description: 'Shipping invoiced amount.' })),
    shipping_refunded: Type.Optional(Type.Number({ description: 'Shipping refunded amount.' })),
    shipping_tax_amount: Type.Optional(Type.Number({ description: 'Shipping tax amount.' })),
    shipping_tax_refunded: Type.Optional(
      Type.Number({ description: 'Shipping tax refunded amount.' }),
    ),
  },
  { ref: 'sales-data-total-interface', description: 'Interface TotalInterface' },
)

export type SalesDataTotalInterface = Static<typeof SalesDataTotalInterfaceSchema>

export const SalesDataShippingInterfaceSchema = Type.Object(
  {
    address: Type.Optional(SalesDataOrderAddressInterfaceSchema),
    extension_attributes: Type.Optional(SalesDataShippingExtensionInterfaceSchema),
    method: Type.Optional(Type.String({ description: 'Shipping method' })),
    total: Type.Optional(SalesDataTotalInterfaceSchema),
  },
  { ref: 'sales-data-shipping-interface', description: 'Interface ShippingInterface' },
)

export type SalesDataShippingInterface = Static<typeof SalesDataShippingInterfaceSchema>

export const SalesDataShippingAssignmentInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(SalesDataShippingAssignmentExtensionInterfaceSchema),
    items: Type.Array(SalesDataOrderItemInterfaceSchema, {
      description: 'Order items of shipping assignment',
    }),
    shipping: SalesDataShippingInterfaceSchema,
    stock_id: Type.Optional(Type.Integer({ description: 'Stock id' })),
  },
  {
    ref: 'sales-data-shipping-assignment-interface',
    description: 'Interface ShippingAssignmentInterface',
  },
)

export type SalesDataShippingAssignmentInterface = Static<
  typeof SalesDataShippingAssignmentInterfaceSchema
>

export const SalesDataOrderExtensionInterfaceSchema = Type.Object(
  {
    amazon_order_reference_id: Type.Optional(Type.String()),
    applied_taxes: Type.Optional(Type.Array(TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema)),
    base_customer_balance_amount: Type.Optional(Type.Number()),
    base_customer_balance_invoiced: Type.Optional(Type.Number()),
    base_customer_balance_refunded: Type.Optional(Type.Number()),
    base_customer_balance_total_refunded: Type.Optional(Type.Number()),
    base_gift_cards_amount: Type.Optional(Type.Number()),
    base_gift_cards_invoiced: Type.Optional(Type.Number()),
    base_gift_cards_refunded: Type.Optional(Type.Number()),
    base_reward_currency_amount: Type.Optional(Type.Number()),
    company_order_attributes: Type.Optional(CompanyDataCompanyOrderInterfaceSchema),
    converting_from_quote: Type.Optional(Type.Boolean()),
    customer_balance_amount: Type.Optional(Type.Number()),
    customer_balance_invoiced: Type.Optional(Type.Number()),
    customer_balance_refunded: Type.Optional(Type.Number()),
    customer_balance_total_refunded: Type.Optional(Type.Number()),
    gift_cards: Type.Optional(Type.Array(GiftCardAccountDataGiftCardInterfaceSchema)),
    gift_cards_amount: Type.Optional(Type.Number()),
    gift_cards_invoiced: Type.Optional(Type.Number()),
    gift_cards_refunded: Type.Optional(Type.Number()),
    gift_message: Type.Optional(GiftMessageDataMessageInterfaceSchema),
    gw_add_card: Type.Optional(Type.String()),
    gw_allow_gift_receipt: Type.Optional(Type.String()),
    gw_base_price: Type.Optional(Type.String()),
    gw_base_price_incl_tax: Type.Optional(Type.String()),
    gw_base_price_invoiced: Type.Optional(Type.String()),
    gw_base_price_refunded: Type.Optional(Type.String()),
    gw_base_tax_amount: Type.Optional(Type.String()),
    gw_base_tax_amount_invoiced: Type.Optional(Type.String()),
    gw_base_tax_amount_refunded: Type.Optional(Type.String()),
    gw_card_base_price: Type.Optional(Type.String()),
    gw_card_base_price_incl_tax: Type.Optional(Type.String()),
    gw_card_base_price_invoiced: Type.Optional(Type.String()),
    gw_card_base_price_refunded: Type.Optional(Type.String()),
    gw_card_base_tax_amount: Type.Optional(Type.String()),
    gw_card_base_tax_invoiced: Type.Optional(Type.String()),
    gw_card_base_tax_refunded: Type.Optional(Type.String()),
    gw_card_price: Type.Optional(Type.String()),
    gw_card_price_incl_tax: Type.Optional(Type.String()),
    gw_card_price_invoiced: Type.Optional(Type.String()),
    gw_card_price_refunded: Type.Optional(Type.String()),
    gw_card_tax_amount: Type.Optional(Type.String()),
    gw_card_tax_invoiced: Type.Optional(Type.String()),
    gw_card_tax_refunded: Type.Optional(Type.String()),
    gw_id: Type.Optional(Type.String()),
    gw_items_base_price: Type.Optional(Type.String()),
    gw_items_base_price_incl_tax: Type.Optional(Type.String()),
    gw_items_base_price_invoiced: Type.Optional(Type.String()),
    gw_items_base_price_refunded: Type.Optional(Type.String()),
    gw_items_base_tax_amount: Type.Optional(Type.String()),
    gw_items_base_tax_invoiced: Type.Optional(Type.String()),
    gw_items_base_tax_refunded: Type.Optional(Type.String()),
    gw_items_price: Type.Optional(Type.String()),
    gw_items_price_incl_tax: Type.Optional(Type.String()),
    gw_items_price_invoiced: Type.Optional(Type.String()),
    gw_items_price_refunded: Type.Optional(Type.String()),
    gw_items_tax_amount: Type.Optional(Type.String()),
    gw_items_tax_invoiced: Type.Optional(Type.String()),
    gw_items_tax_refunded: Type.Optional(Type.String()),
    gw_price: Type.Optional(Type.String()),
    gw_price_incl_tax: Type.Optional(Type.String()),
    gw_price_invoiced: Type.Optional(Type.String()),
    gw_price_refunded: Type.Optional(Type.String()),
    gw_tax_amount: Type.Optional(Type.String()),
    gw_tax_amount_invoiced: Type.Optional(Type.String()),
    gw_tax_amount_refunded: Type.Optional(Type.String()),
    item_applied_taxes: Type.Optional(Type.Array(TaxDataOrderTaxDetailsItemInterfaceSchema)),
    payment_additional_info: Type.Optional(
      Type.Array(PaymentDataPaymentAdditionalInfoInterfaceSchema),
    ),
    reward_currency_amount: Type.Optional(Type.Number()),
    reward_points_balance: Type.Optional(Type.Integer()),
    shipping_assignments: Type.Optional(Type.Array(SalesDataShippingAssignmentInterfaceSchema)),
  },
  {
    ref: 'sales-data-order-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderInterface',
  },
)

export type SalesDataOrderExtensionInterface = Static<typeof SalesDataOrderExtensionInterfaceSchema>

export const VaultDataPaymentTokenInterfaceSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ description: 'Token creation timestamp' })),
    customer_id: Type.Optional(Type.Integer({ description: 'Customer ID.' })),
    entity_id: Type.Optional(Type.Integer({ description: 'Entity ID.' })),
    expires_at: Type.Optional(Type.String({ description: 'Token expiration timestamp' })),
    gateway_token: Type.String({ description: 'Gateway token ID' }),
    is_active: Type.Boolean({ description: 'Is active.' }),
    is_visible: Type.Boolean({ description: 'Is visible.' }),
    payment_method_code: Type.String({ description: 'Payment method code' }),
    public_hash: Type.String({ description: 'Public hash' }),
    token_details: Type.String({ description: 'Token details' }),
    type: Type.String({ description: 'Type' }),
  },
  {
    ref: 'vault-data-payment-token-interface',
    description: 'Gateway vault payment token interface.',
  },
)

export type VaultDataPaymentTokenInterface = Static<typeof VaultDataPaymentTokenInterfaceSchema>

export const SalesDataOrderPaymentExtensionInterfaceSchema = Type.Object(
  { vault_payment_token: Type.Optional(VaultDataPaymentTokenInterfaceSchema) },
  {
    ref: 'sales-data-order-payment-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderPaymentInterface',
  },
)

export type SalesDataOrderPaymentExtensionInterface = Static<
  typeof SalesDataOrderPaymentExtensionInterfaceSchema
>

export const SalesDataOrderPaymentInterfaceSchema = Type.Object(
  {
    account_status: Type.String({ description: 'Account status.' }),
    additional_data: Type.Optional(Type.String({ description: 'Additional data.' })),
    additional_information: Type.Array(Type.String(), {
      description: 'Array of additional information.',
    }),
    address_status: Type.Optional(Type.String({ description: 'Address status.' })),
    amount_authorized: Type.Optional(Type.Number({ description: 'Amount authorized.' })),
    amount_canceled: Type.Optional(Type.Number({ description: 'Amount canceled.' })),
    amount_ordered: Type.Optional(Type.Number({ description: 'Amount ordered.' })),
    amount_paid: Type.Optional(Type.Number({ description: 'Amount paid.' })),
    amount_refunded: Type.Optional(Type.Number({ description: 'Amount refunded.' })),
    anet_trans_method: Type.Optional(Type.String({ description: 'Anet transaction method.' })),
    base_amount_authorized: Type.Optional(Type.Number({ description: 'Base amount authorized.' })),
    base_amount_canceled: Type.Optional(Type.Number({ description: 'Base amount canceled.' })),
    base_amount_ordered: Type.Optional(Type.Number({ description: 'Base amount ordered.' })),
    base_amount_paid: Type.Optional(Type.Number({ description: 'Base amount paid.' })),
    base_amount_paid_online: Type.Optional(
      Type.Number({ description: 'Base amount paid online.' }),
    ),
    base_amount_refunded: Type.Optional(Type.Number({ description: 'Base amount refunded.' })),
    base_amount_refunded_online: Type.Optional(
      Type.Number({ description: 'Base amount refunded online.' }),
    ),
    base_shipping_amount: Type.Optional(Type.Number({ description: 'Base shipping amount.' })),
    base_shipping_captured: Type.Optional(
      Type.Number({ description: 'Base shipping captured amount.' }),
    ),
    base_shipping_refunded: Type.Optional(
      Type.Number({ description: 'Base shipping refunded amount.' }),
    ),
    cc_approval: Type.Optional(Type.String({ description: 'Credit card approval.' })),
    cc_avs_status: Type.Optional(Type.String({ description: 'Credit card avs status.' })),
    cc_cid_status: Type.Optional(Type.String({ description: 'Credit card CID status.' })),
    cc_debug_request_body: Type.Optional(
      Type.String({ description: 'Credit card debug request body.' }),
    ),
    cc_debug_response_body: Type.Optional(
      Type.String({ description: 'Credit card debug response body.' }),
    ),
    cc_debug_response_serialized: Type.Optional(
      Type.String({ description: 'Credit card debug response serialized.' }),
    ),
    cc_exp_month: Type.Optional(Type.String({ description: 'Credit card expiration month.' })),
    cc_exp_year: Type.Optional(Type.String({ description: 'Credit card expiration year.' })),
    cc_last4: Type.String({ description: 'Last four digits of the credit card.' }),
    cc_number_enc: Type.Optional(Type.String({ description: 'Encrypted credit card number.' })),
    cc_owner: Type.Optional(Type.String({ description: 'Credit card number.' })),
    cc_secure_verify: Type.Optional(Type.String({ description: 'Credit card secure verify.' })),
    cc_ss_issue: Type.Optional(Type.String({ description: 'Credit card SS issue.' })),
    cc_ss_start_month: Type.Optional(Type.String({ description: 'Credit card SS start month.' })),
    cc_ss_start_year: Type.Optional(Type.String({ description: 'Credit card SS start year.' })),
    cc_status: Type.Optional(Type.String({ description: 'Credit card status.' })),
    cc_status_description: Type.Optional(
      Type.String({ description: 'Credit card status description.' }),
    ),
    cc_trans_id: Type.Optional(Type.String({ description: 'Credit card transaction ID.' })),
    cc_type: Type.Optional(Type.String({ description: 'Credit card type.' })),
    echeck_account_name: Type.Optional(Type.String({ description: 'eCheck account name.' })),
    echeck_account_type: Type.Optional(Type.String({ description: 'eCheck account type.' })),
    echeck_bank_name: Type.Optional(Type.String({ description: 'eCheck bank name.' })),
    echeck_routing_number: Type.Optional(Type.String({ description: 'eCheck routing number.' })),
    echeck_type: Type.Optional(Type.String({ description: 'eCheck type.' })),
    entity_id: Type.Optional(Type.Integer({ description: 'Entity ID.' })),
    extension_attributes: Type.Optional(SalesDataOrderPaymentExtensionInterfaceSchema),
    last_trans_id: Type.Optional(Type.String({ description: 'Last transaction ID.' })),
    method: Type.String({ description: 'Method.' }),
    parent_id: Type.Optional(Type.Integer({ description: 'Parent ID.' })),
    po_number: Type.Optional(Type.String({ description: 'PO number.' })),
    protection_eligibility: Type.Optional(Type.String({ description: 'Protection eligibility.' })),
    quote_payment_id: Type.Optional(Type.Integer({ description: 'Quote payment ID.' })),
    shipping_amount: Type.Optional(Type.Number({ description: 'Shipping amount.' })),
    shipping_captured: Type.Optional(Type.Number({ description: 'Shipping captured.' })),
    shipping_refunded: Type.Optional(Type.Number({ description: 'Shipping refunded.' })),
  },
  {
    ref: 'sales-data-order-payment-interface',
    description:
      'Order payment interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  },
)

export type SalesDataOrderPaymentInterface = Static<typeof SalesDataOrderPaymentInterfaceSchema>

export const SalesDataOrderStatusHistoryExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-order-status-history-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderStatusHistoryInterface',
  },
)

export type SalesDataOrderStatusHistoryExtensionInterface = Static<
  typeof SalesDataOrderStatusHistoryExtensionInterfaceSchema
>

export const SalesDataOrderStatusHistoryInterfaceSchema = Type.Object(
  {
    comment: Type.String({ description: 'Comment.' }),
    created_at: Type.Optional(Type.String({ description: 'Created-at timestamp.' })),
    entity_id: Type.Optional(Type.Integer({ description: 'Order status history ID.' })),
    entity_name: Type.Optional(Type.String({ description: 'Entity name.' })),
    extension_attributes: Type.Optional(SalesDataOrderStatusHistoryExtensionInterfaceSchema),
    is_customer_notified: Type.Integer({ description: 'Is-customer-notified flag value.' }),
    is_visible_on_front: Type.Integer({ description: 'Is-visible-on-storefront flag value.' }),
    parent_id: Type.Integer({ description: 'Parent ID.' }),
    status: Type.Optional(Type.String({ description: 'Status.' })),
  },
  {
    ref: 'sales-data-order-status-history-interface',
    description:
      'Order status history interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  },
)

export type SalesDataOrderStatusHistoryInterface = Static<
  typeof SalesDataOrderStatusHistoryInterfaceSchema
>

export const SalesDataOrderInterfaceSchema = Type.Object(
  {
    adjustment_negative: Type.Optional(Type.Number({ description: 'Negative adjustment value.' })),
    adjustment_positive: Type.Optional(Type.Number({ description: 'Positive adjustment value.' })),
    applied_rule_ids: Type.Optional(Type.String({ description: 'Applied rule IDs.' })),
    base_adjustment_negative: Type.Optional(
      Type.Number({ description: 'Base negative adjustment value.' }),
    ),
    base_adjustment_positive: Type.Optional(
      Type.Number({ description: 'Base positive adjustment value.' }),
    ),
    base_currency_code: Type.Optional(Type.String({ description: 'Base currency code.' })),
    base_discount_amount: Type.Optional(Type.Number({ description: 'Base discount amount.' })),
    base_discount_canceled: Type.Optional(Type.Number({ description: 'Base discount canceled.' })),
    base_discount_invoiced: Type.Optional(Type.Number({ description: 'Base discount invoiced.' })),
    base_discount_refunded: Type.Optional(Type.Number({ description: 'Base discount refunded.' })),
    base_discount_tax_compensation_amount: Type.Optional(
      Type.Number({ description: 'Base discount tax compensation amount.' }),
    ),
    base_discount_tax_compensation_invoiced: Type.Optional(
      Type.Number({ description: 'Base discount tax compensation invoiced.' }),
    ),
    base_discount_tax_compensation_refunded: Type.Optional(
      Type.Number({ description: 'Base discount tax compensation refunded.' }),
    ),
    base_grand_total: Type.Number({ description: 'Base grand total.' }),
    base_shipping_amount: Type.Optional(Type.Number({ description: 'Base shipping amount.' })),
    base_shipping_canceled: Type.Optional(Type.Number({ description: 'Base shipping canceled.' })),
    base_shipping_discount_amount: Type.Optional(
      Type.Number({ description: 'Base shipping discount amount.' }),
    ),
    base_shipping_discount_tax_compensation_amnt: Type.Optional(
      Type.Number({ description: 'Base shipping discount tax compensation amount.' }),
    ),
    base_shipping_incl_tax: Type.Optional(
      Type.Number({ description: 'Base shipping including tax.' }),
    ),
    base_shipping_invoiced: Type.Optional(Type.Number({ description: 'Base shipping invoiced.' })),
    base_shipping_refunded: Type.Optional(Type.Number({ description: 'Base shipping refunded.' })),
    base_shipping_tax_amount: Type.Optional(
      Type.Number({ description: 'Base shipping tax amount.' }),
    ),
    base_shipping_tax_refunded: Type.Optional(
      Type.Number({ description: 'Base shipping tax refunded.' }),
    ),
    base_subtotal: Type.Optional(Type.Number({ description: 'Base subtotal.' })),
    base_subtotal_canceled: Type.Optional(Type.Number({ description: 'Base subtotal canceled.' })),
    base_subtotal_incl_tax: Type.Optional(
      Type.Number({ description: 'Base subtotal including tax.' }),
    ),
    base_subtotal_invoiced: Type.Optional(Type.Number({ description: 'Base subtotal invoiced.' })),
    base_subtotal_refunded: Type.Optional(Type.Number({ description: 'Base subtotal refunded.' })),
    base_tax_amount: Type.Optional(Type.Number({ description: 'Base tax amount.' })),
    base_tax_canceled: Type.Optional(Type.Number({ description: 'Base tax canceled.' })),
    base_tax_invoiced: Type.Optional(Type.Number({ description: 'Base tax invoiced.' })),
    base_tax_refunded: Type.Optional(Type.Number({ description: 'Base tax refunded.' })),
    base_to_global_rate: Type.Optional(Type.Number({ description: 'Base-to-global rate.' })),
    base_to_order_rate: Type.Optional(Type.Number({ description: 'Base-to-order rate.' })),
    base_total_canceled: Type.Optional(Type.Number({ description: 'Base total canceled.' })),
    base_total_due: Type.Optional(Type.Number({ description: 'Base total due.' })),
    base_total_invoiced: Type.Optional(Type.Number({ description: 'Base total invoiced.' })),
    base_total_invoiced_cost: Type.Optional(
      Type.Number({ description: 'Base total invoiced cost.' }),
    ),
    base_total_offline_refunded: Type.Optional(
      Type.Number({ description: 'Base total offline refunded.' }),
    ),
    base_total_online_refunded: Type.Optional(
      Type.Number({ description: 'Base total online refunded.' }),
    ),
    base_total_paid: Type.Optional(Type.Number({ description: 'Base total paid.' })),
    base_total_qty_ordered: Type.Optional(
      Type.Number({ description: 'Base total quantity ordered.' }),
    ),
    base_total_refunded: Type.Optional(Type.Number({ description: 'Base total refunded.' })),
    billing_address: Type.Optional(SalesDataOrderAddressInterfaceSchema),
    billing_address_id: Type.Optional(Type.Integer({ description: 'Billing address ID.' })),
    can_ship_partially: Type.Optional(
      Type.Integer({ description: 'Can-ship-partially flag value.' }),
    ),
    can_ship_partially_item: Type.Optional(
      Type.Integer({ description: 'Can-ship-partially-item flag value.' }),
    ),
    coupon_code: Type.Optional(Type.String({ description: 'Coupon code.' })),
    created_at: Type.Optional(Type.String({ description: 'Created-at timestamp.' })),
    customer_dob: Type.Optional(Type.String({ description: 'Customer date-of-birth (DOB).' })),
    customer_email: Type.String({ description: 'Customer email address.' }),
    customer_firstname: Type.Optional(Type.String({ description: 'Customer first name.' })),
    customer_gender: Type.Optional(Type.Integer({ description: 'Customer gender.' })),
    customer_group_id: Type.Optional(Type.Integer({ description: 'Customer group ID.' })),
    customer_id: Type.Optional(Type.Integer({ description: 'Customer ID.' })),
    customer_is_guest: Type.Optional(
      Type.Integer({ description: 'Customer-is-guest flag value.' }),
    ),
    customer_lastname: Type.Optional(Type.String({ description: 'Customer last name.' })),
    customer_middlename: Type.Optional(Type.String({ description: 'Customer middle name.' })),
    customer_note: Type.Optional(Type.String({ description: 'Customer note.' })),
    customer_note_notify: Type.Optional(
      Type.Integer({ description: 'Customer-note-notify flag value.' }),
    ),
    customer_prefix: Type.Optional(Type.String({ description: 'Customer prefix.' })),
    customer_suffix: Type.Optional(Type.String({ description: 'Customer suffix.' })),
    customer_taxvat: Type.Optional(Type.String({ description: 'Customer value-added tax (VAT).' })),
    discount_amount: Type.Optional(Type.Number({ description: 'Discount amount.' })),
    discount_canceled: Type.Optional(Type.Number({ description: 'Discount canceled.' })),
    discount_description: Type.Optional(Type.String({ description: 'Discount description.' })),
    discount_invoiced: Type.Optional(Type.Number({ description: 'Discount invoiced.' })),
    discount_refunded: Type.Optional(Type.Number({ description: 'Discount refunded amount.' })),
    discount_tax_compensation_amount: Type.Optional(
      Type.Number({ description: 'Discount tax compensation amount.' }),
    ),
    discount_tax_compensation_invoiced: Type.Optional(
      Type.Number({ description: 'Discount tax compensation invoiced amount.' }),
    ),
    discount_tax_compensation_refunded: Type.Optional(
      Type.Number({ description: 'Discount tax compensation refunded amount.' }),
    ),
    edit_increment: Type.Optional(Type.Integer({ description: 'Edit increment value.' })),
    email_sent: Type.Optional(Type.Integer({ description: 'Email-sent flag value.' })),
    entity_id: Type.Optional(Type.Integer({ description: 'Order ID.' })),
    ext_customer_id: Type.Optional(Type.String({ description: 'External customer ID.' })),
    ext_order_id: Type.Optional(Type.String({ description: 'External order ID.' })),
    extension_attributes: Type.Optional(SalesDataOrderExtensionInterfaceSchema),
    forced_shipment_with_invoice: Type.Optional(
      Type.Integer({ description: 'Forced-shipment-with-invoice flag value.' }),
    ),
    global_currency_code: Type.Optional(Type.String({ description: 'Global currency code.' })),
    grand_total: Type.Number({ description: 'Grand total.' }),
    hold_before_state: Type.Optional(Type.String({ description: 'Hold before state.' })),
    hold_before_status: Type.Optional(Type.String({ description: 'Hold before status.' })),
    increment_id: Type.Optional(Type.String({ description: 'Increment ID.' })),
    is_virtual: Type.Optional(Type.Integer({ description: 'Is-virtual flag value.' })),
    items: Type.Array(SalesDataOrderItemInterfaceSchema, { description: 'Array of items.' }),
    order_currency_code: Type.Optional(Type.String({ description: 'Order currency code.' })),
    original_increment_id: Type.Optional(Type.String({ description: 'Original increment ID.' })),
    payment: Type.Optional(SalesDataOrderPaymentInterfaceSchema),
    payment_auth_expiration: Type.Optional(
      Type.Integer({ description: 'Payment authorization expiration date.' }),
    ),
    payment_authorization_amount: Type.Optional(
      Type.Number({ description: 'Payment authorization amount.' }),
    ),
    protect_code: Type.Optional(Type.String({ description: 'Protect code.' })),
    quote_address_id: Type.Optional(Type.Integer({ description: 'Quote address ID.' })),
    quote_id: Type.Optional(Type.Integer({ description: 'Quote ID.' })),
    relation_child_id: Type.Optional(Type.String({ description: 'Relation child ID.' })),
    relation_child_real_id: Type.Optional(Type.String({ description: 'Relation child real ID.' })),
    relation_parent_id: Type.Optional(Type.String({ description: 'Relation parent ID.' })),
    relation_parent_real_id: Type.Optional(
      Type.String({ description: 'Relation parent real ID.' }),
    ),
    remote_ip: Type.Optional(Type.String({ description: 'Remote IP address.' })),
    shipping_amount: Type.Optional(Type.Number({ description: 'Shipping amount.' })),
    shipping_canceled: Type.Optional(Type.Number({ description: 'Shipping canceled amount.' })),
    shipping_description: Type.Optional(Type.String({ description: 'Shipping description.' })),
    shipping_discount_amount: Type.Optional(
      Type.Number({ description: 'Shipping discount amount.' }),
    ),
    shipping_discount_tax_compensation_amount: Type.Optional(
      Type.Number({ description: 'Shipping discount tax compensation amount.' }),
    ),
    shipping_incl_tax: Type.Optional(
      Type.Number({ description: 'Shipping including tax amount.' }),
    ),
    shipping_invoiced: Type.Optional(Type.Number({ description: 'Shipping invoiced amount.' })),
    shipping_refunded: Type.Optional(Type.Number({ description: 'Shipping refunded amount.' })),
    shipping_tax_amount: Type.Optional(Type.Number({ description: 'Shipping tax amount.' })),
    shipping_tax_refunded: Type.Optional(
      Type.Number({ description: 'Shipping tax refunded amount.' }),
    ),
    state: Type.Optional(Type.String({ description: 'State.' })),
    status: Type.Optional(Type.String({ description: 'Status.' })),
    status_histories: Type.Optional(
      Type.Array(SalesDataOrderStatusHistoryInterfaceSchema, {
        description: 'Array of status histories.',
      }),
    ),
    store_currency_code: Type.Optional(Type.String({ description: 'Store currency code.' })),
    store_id: Type.Optional(Type.Integer({ description: 'Store ID.' })),
    store_name: Type.Optional(Type.String({ description: 'Store name.' })),
    store_to_base_rate: Type.Optional(Type.Number({ description: 'Store-to-base rate.' })),
    store_to_order_rate: Type.Optional(Type.Number({ description: 'Store-to-order rate.' })),
    subtotal: Type.Optional(Type.Number({ description: 'Subtotal.' })),
    subtotal_canceled: Type.Optional(Type.Number({ description: 'Subtotal canceled amount.' })),
    subtotal_incl_tax: Type.Optional(
      Type.Number({ description: 'Subtotal including tax amount.' }),
    ),
    subtotal_invoiced: Type.Optional(Type.Number({ description: 'Subtotal invoiced amount.' })),
    subtotal_refunded: Type.Optional(Type.Number({ description: 'Subtotal refunded amount.' })),
    tax_amount: Type.Optional(Type.Number({ description: 'Tax amount.' })),
    tax_canceled: Type.Optional(Type.Number({ description: 'Tax canceled amount.' })),
    tax_invoiced: Type.Optional(Type.Number({ description: 'Tax invoiced amount.' })),
    tax_refunded: Type.Optional(Type.Number({ description: 'Tax refunded amount.' })),
    total_canceled: Type.Optional(Type.Number({ description: 'Total canceled.' })),
    total_due: Type.Optional(Type.Number({ description: 'Total due.' })),
    total_invoiced: Type.Optional(Type.Number({ description: 'Total invoiced amount.' })),
    total_item_count: Type.Optional(Type.Integer({ description: 'Total item count.' })),
    total_offline_refunded: Type.Optional(
      Type.Number({ description: 'Total offline refunded amount.' }),
    ),
    total_online_refunded: Type.Optional(
      Type.Number({ description: 'Total online refunded amount.' }),
    ),
    total_paid: Type.Optional(Type.Number({ description: 'Total paid.' })),
    total_qty_ordered: Type.Optional(Type.Number({ description: 'Total quantity ordered.' })),
    total_refunded: Type.Optional(Type.Number({ description: 'Total amount refunded.' })),
    updated_at: Type.Optional(Type.String({ description: 'Updated-at timestamp.' })),
    weight: Type.Optional(Type.Number({ description: 'Weight.' })),
    x_forwarded_for: Type.Optional(Type.String({ description: 'X-Forwarded-For field value.' })),
  },
  {
    ref: 'sales-data-order-interface',
    description:
      'Order interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  },
)

export type SalesDataOrderInterface = Static<typeof SalesDataOrderInterfaceSchema>

export const SalesDataInvoiceExtensionInterfaceSchema = Type.Object(
  {
    base_customer_balance_amount: Type.Optional(Type.Number()),
    base_gift_cards_amount: Type.Optional(Type.Number()),
    customer_balance_amount: Type.Optional(Type.Number()),
    gift_cards_amount: Type.Optional(Type.Number()),
    gw_base_price: Type.Optional(Type.String()),
    gw_base_tax_amount: Type.Optional(Type.String()),
    gw_card_base_price: Type.Optional(Type.String()),
    gw_card_base_tax_amount: Type.Optional(Type.String()),
    gw_card_price: Type.Optional(Type.String()),
    gw_card_tax_amount: Type.Optional(Type.String()),
    gw_items_base_price: Type.Optional(Type.String()),
    gw_items_base_tax_amount: Type.Optional(Type.String()),
    gw_items_price: Type.Optional(Type.String()),
    gw_items_tax_amount: Type.Optional(Type.String()),
    gw_price: Type.Optional(Type.String()),
    gw_tax_amount: Type.Optional(Type.String()),
    vertex_tax_calculation_billing_address: Type.Optional(SalesDataOrderAddressInterfaceSchema),
    vertex_tax_calculation_order: Type.Optional(SalesDataOrderInterfaceSchema),
    vertex_tax_calculation_shipping_address: Type.Optional(SalesDataOrderAddressInterfaceSchema),
  },
  {
    ref: 'sales-data-invoice-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceInterface',
  },
)

export type SalesDataInvoiceExtensionInterface = Static<
  typeof SalesDataInvoiceExtensionInterfaceSchema
>

export const SalesDataInvoiceItemExtensionInterfaceSchema = Type.Object(
  {
    invoice_text_codes: Type.Optional(Type.Array(Type.String())),
    tax_codes: Type.Optional(Type.Array(Type.String())),
    vertex_tax_codes: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'sales-data-invoice-item-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemInterface',
  },
)

export type SalesDataInvoiceItemExtensionInterface = Static<
  typeof SalesDataInvoiceItemExtensionInterfaceSchema
>

export const SalesDataInvoiceItemInterfaceSchema = Type.Object(
  {
    additional_data: Type.Optional(Type.String({ description: 'Additional data.' })),
    base_cost: Type.Optional(Type.Number({ description: 'Base cost.' })),
    base_discount_amount: Type.Optional(Type.Number({ description: 'Base discount amount.' })),
    base_discount_tax_compensation_amount: Type.Optional(
      Type.Number({ description: 'Base discount tax compensation amount.' }),
    ),
    base_price: Type.Optional(Type.Number({ description: 'Base price.' })),
    base_price_incl_tax: Type.Optional(Type.Number({ description: 'Base price including tax.' })),
    base_row_total: Type.Optional(Type.Number({ description: 'Base row total.' })),
    base_row_total_incl_tax: Type.Optional(
      Type.Number({ description: 'Base row total including tax.' }),
    ),
    base_tax_amount: Type.Optional(Type.Number({ description: 'Base tax amount.' })),
    description: Type.Optional(Type.String({ description: 'Description.' })),
    discount_amount: Type.Optional(Type.Number({ description: 'Discount amount.' })),
    discount_tax_compensation_amount: Type.Optional(
      Type.Number({ description: 'Discount tax compensation amount.' }),
    ),
    entity_id: Type.Optional(Type.Integer({ description: 'Invoice item ID.' })),
    extension_attributes: Type.Optional(SalesDataInvoiceItemExtensionInterfaceSchema),
    name: Type.Optional(Type.String({ description: 'Name.' })),
    order_item_id: Type.Integer({ description: 'Order item ID.' }),
    parent_id: Type.Optional(Type.Integer({ description: 'Parent ID.' })),
    price: Type.Optional(Type.Number({ description: 'Price.' })),
    price_incl_tax: Type.Optional(Type.Number({ description: 'Price including tax.' })),
    product_id: Type.Optional(Type.Integer({ description: 'Product ID.' })),
    qty: Type.Number({ description: 'Quantity.' }),
    row_total: Type.Optional(Type.Number({ description: 'Row total.' })),
    row_total_incl_tax: Type.Optional(Type.Number({ description: 'Row total including tax.' })),
    sku: Type.String({ description: 'SKU.' }),
    tax_amount: Type.Optional(Type.Number({ description: 'Tax amount.' })),
  },
  {
    ref: 'sales-data-invoice-item-interface',
    description:
      'Invoice item interface. An invoice is a record of the receipt of payment for an order. An invoice item is a purchased item in an invoice.',
  },
)

export type SalesDataInvoiceItemInterface = Static<typeof SalesDataInvoiceItemInterfaceSchema>

export const SalesDataInvoiceInterfaceSchema = Type.Object(
  {
    base_currency_code: Type.Optional(Type.String({ description: 'Base currency code.' })),
    base_discount_amount: Type.Optional(Type.Number({ description: 'Base discount amount.' })),
    base_discount_tax_compensation_amount: Type.Optional(
      Type.Number({ description: 'Base discount tax compensation amount.' }),
    ),
    base_grand_total: Type.Optional(Type.Number({ description: 'Base grand total.' })),
    base_shipping_amount: Type.Optional(Type.Number({ description: 'Base shipping amount.' })),
    base_shipping_discount_tax_compensation_amnt: Type.Optional(
      Type.Number({ description: 'Base shipping discount tax compensation amount.' }),
    ),
    base_shipping_incl_tax: Type.Optional(
      Type.Number({ description: 'Base shipping including tax.' }),
    ),
    base_shipping_tax_amount: Type.Optional(
      Type.Number({ description: 'Base shipping tax amount.' }),
    ),
    base_subtotal: Type.Optional(Type.Number({ description: 'Base subtotal.' })),
    base_subtotal_incl_tax: Type.Optional(
      Type.Number({ description: 'Base subtotal including tax.' }),
    ),
    base_tax_amount: Type.Optional(Type.Number({ description: 'Base tax amount.' })),
    base_to_global_rate: Type.Optional(Type.Number({ description: 'Base-to-global rate.' })),
    base_to_order_rate: Type.Optional(Type.Number({ description: 'Base-to-order rate.' })),
    base_total_refunded: Type.Optional(Type.Number({ description: 'Base total refunded.' })),
    billing_address_id: Type.Optional(Type.Integer({ description: 'Billing address ID.' })),
    can_void_flag: Type.Optional(Type.Integer({ description: 'Can void flag value.' })),
    comments: Type.Optional(
      Type.Array(SalesDataInvoiceCommentInterfaceSchema, {
        description: 'Array of any invoice comments. Otherwise, null.',
      }),
    ),
    created_at: Type.Optional(Type.String({ description: 'Created-at timestamp.' })),
    discount_amount: Type.Optional(Type.Number({ description: 'Discount amount.' })),
    discount_description: Type.Optional(Type.String({ description: 'Discount description.' })),
    discount_tax_compensation_amount: Type.Optional(
      Type.Number({ description: 'Discount tax compensation amount.' }),
    ),
    email_sent: Type.Optional(Type.Integer({ description: 'Email-sent flag value.' })),
    entity_id: Type.Optional(Type.Integer({ description: 'Invoice ID.' })),
    extension_attributes: Type.Optional(SalesDataInvoiceExtensionInterfaceSchema),
    global_currency_code: Type.Optional(Type.String({ description: 'Global currency code.' })),
    grand_total: Type.Optional(Type.Number({ description: 'Grand total.' })),
    increment_id: Type.Optional(Type.String({ description: 'Increment ID.' })),
    is_used_for_refund: Type.Optional(
      Type.Integer({ description: 'Is-used-for-refund flag value.' }),
    ),
    items: Type.Array(SalesDataInvoiceItemInterfaceSchema, {
      description: 'Array of invoice items.',
    }),
    order_currency_code: Type.Optional(Type.String({ description: 'Order currency code.' })),
    order_id: Type.Integer({ description: 'Order ID.' }),
    shipping_address_id: Type.Optional(Type.Integer({ description: 'Shipping address ID.' })),
    shipping_amount: Type.Optional(Type.Number({ description: 'Shipping amount.' })),
    shipping_discount_tax_compensation_amount: Type.Optional(
      Type.Number({ description: 'Shipping discount tax compensation amount.' }),
    ),
    shipping_incl_tax: Type.Optional(Type.Number({ description: 'Shipping including tax.' })),
    shipping_tax_amount: Type.Optional(Type.Number({ description: 'Shipping tax amount.' })),
    state: Type.Optional(Type.Integer({ description: 'State.' })),
    store_currency_code: Type.Optional(Type.String({ description: 'Store currency code.' })),
    store_id: Type.Optional(Type.Integer({ description: 'Store ID.' })),
    store_to_base_rate: Type.Optional(Type.Number({ description: 'Store-to-base rate.' })),
    store_to_order_rate: Type.Optional(Type.Number({ description: 'Store-to-order rate.' })),
    subtotal: Type.Optional(Type.Number({ description: 'Subtotal.' })),
    subtotal_incl_tax: Type.Optional(Type.Number({ description: 'Subtotal including tax.' })),
    tax_amount: Type.Optional(Type.Number({ description: 'Tax amount.' })),
    total_qty: Type.Number({ description: 'Total quantity.' }),
    transaction_id: Type.Optional(Type.String({ description: 'Transaction ID.' })),
    updated_at: Type.Optional(Type.String({ description: 'Updated-at timestamp.' })),
  },
  {
    ref: 'sales-data-invoice-interface',
    description:
      'Invoice interface. An invoice is a record of the receipt of payment for an order.',
  },
)

export type SalesDataInvoiceInterface = Static<typeof SalesDataInvoiceInterfaceSchema>

export const SalesDataInvoiceItemCreationExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-invoice-item-creation-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemCreationInterface',
  },
)

export type SalesDataInvoiceItemCreationExtensionInterface = Static<
  typeof SalesDataInvoiceItemCreationExtensionInterfaceSchema
>

export const SalesDataInvoiceItemCreationInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(SalesDataInvoiceItemCreationExtensionInterfaceSchema),
    order_item_id: Type.Integer({ description: 'Order item ID.' }),
    qty: Type.Number({ description: 'Quantity.' }),
  },
  {
    ref: 'sales-data-invoice-item-creation-interface',
    description: 'Input argument for invoice creation Interface InvoiceItemCreationInterface',
  },
)

export type SalesDataInvoiceItemCreationInterface = Static<
  typeof SalesDataInvoiceItemCreationInterfaceSchema
>

export const SalesDataInvoiceSearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(SalesDataInvoiceInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'sales-data-invoice-search-result-interface',
    description:
      'Invoice search result interface. An invoice is a record of the receipt of payment for an order.',
  },
)

export type SalesDataInvoiceSearchResultInterface = Static<
  typeof SalesDataInvoiceSearchResultInterfaceSchema
>

export const SalesDataOrderItemSearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(SalesDataOrderItemInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'sales-data-order-item-search-result-interface',
    description:
      'Order item search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  },
)

export type SalesDataOrderItemSearchResultInterface = Static<
  typeof SalesDataOrderItemSearchResultInterfaceSchema
>

export const SalesDataOrderSearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(SalesDataOrderInterfaceSchema, { description: 'Array of collection items.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'sales-data-order-search-result-interface',
    description:
      'Order search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  },
)

export type SalesDataOrderSearchResultInterface = Static<
  typeof SalesDataOrderSearchResultInterfaceSchema
>

export const SalesDataOrderStatusHistorySearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(SalesDataOrderStatusHistoryInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'sales-data-order-status-history-search-result-interface',
    description:
      'Order status history search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  },
)

export type SalesDataOrderStatusHistorySearchResultInterface = Static<
  typeof SalesDataOrderStatusHistorySearchResultInterfaceSchema
>

export const SalesDataShipmentCommentCreationExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-shipment-comment-creation-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentCreationInterface',
  },
)

export type SalesDataShipmentCommentCreationExtensionInterface = Static<
  typeof SalesDataShipmentCommentCreationExtensionInterfaceSchema
>

export const SalesDataShipmentCommentCreationInterfaceSchema = Type.Object(
  {
    comment: Type.String({ description: 'Comment.' }),
    extension_attributes: Type.Optional(SalesDataShipmentCommentCreationExtensionInterfaceSchema),
    is_visible_on_front: Type.Integer({ description: 'Is-visible-on-storefront flag value.' }),
  },
  {
    ref: 'sales-data-shipment-comment-creation-interface',
    description: 'Interface ShipmentCommentCreationInterface',
  },
)

export type SalesDataShipmentCommentCreationInterface = Static<
  typeof SalesDataShipmentCommentCreationInterfaceSchema
>

export const SalesDataShipmentCommentExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-shipment-comment-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentInterface',
  },
)

export type SalesDataShipmentCommentExtensionInterface = Static<
  typeof SalesDataShipmentCommentExtensionInterfaceSchema
>

export const SalesDataShipmentCommentInterfaceSchema = Type.Object(
  {
    comment: Type.String({ description: 'Comment.' }),
    created_at: Type.Optional(Type.String({ description: 'Created-at timestamp.' })),
    entity_id: Type.Optional(Type.Integer({ description: 'Invoice ID.' })),
    extension_attributes: Type.Optional(SalesDataShipmentCommentExtensionInterfaceSchema),
    is_customer_notified: Type.Integer({ description: 'Is-customer-notified flag value.' }),
    is_visible_on_front: Type.Integer({ description: 'Is-visible-on-storefront flag value.' }),
    parent_id: Type.Integer({ description: 'Parent ID.' }),
  },
  {
    ref: 'sales-data-shipment-comment-interface',
    description:
      'Shipment comment interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A shipment document can contain comments.',
  },
)

export type SalesDataShipmentCommentInterface = Static<
  typeof SalesDataShipmentCommentInterfaceSchema
>

export const SalesDataShipmentCommentSearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(SalesDataShipmentCommentInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'sales-data-shipment-comment-search-result-interface',
    description:
      'Shipment comment search result interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A shipment document can contain comments.',
  },
)

export type SalesDataShipmentCommentSearchResultInterface = Static<
  typeof SalesDataShipmentCommentSearchResultInterfaceSchema
>

export const SalesDataShipmentCreationArgumentsExtensionInterfaceSchema = Type.Object(
  {
    ext_location_id: Type.Optional(Type.String()),
    ext_return_shipment_id: Type.Optional(Type.String()),
    ext_shipment_id: Type.Optional(Type.String()),
    ext_tracking_reference: Type.Optional(Type.String()),
    ext_tracking_url: Type.Optional(Type.String()),
    shipping_label: Type.Optional(Type.String()),
  },
  {
    ref: 'sales-data-shipment-creation-arguments-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCreationArgumentsInterface',
  },
)

export type SalesDataShipmentCreationArgumentsExtensionInterface = Static<
  typeof SalesDataShipmentCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataShipmentCreationArgumentsInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(SalesDataShipmentCreationArgumentsExtensionInterfaceSchema),
  },
  {
    ref: 'sales-data-shipment-creation-arguments-interface',
    description: 'Interface for creation arguments for Shipment.',
  },
)

export type SalesDataShipmentCreationArgumentsInterface = Static<
  typeof SalesDataShipmentCreationArgumentsInterfaceSchema
>

export const SalesDataShipmentExtensionInterfaceSchema = Type.Object(
  {
    ext_location_id: Type.Optional(Type.String()),
    ext_return_shipment_id: Type.Optional(Type.String()),
    ext_shipment_id: Type.Optional(Type.String()),
    ext_tracking_reference: Type.Optional(Type.String()),
    ext_tracking_url: Type.Optional(Type.String()),
  },
  {
    ref: 'sales-data-shipment-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentInterface',
  },
)

export type SalesDataShipmentExtensionInterface = Static<
  typeof SalesDataShipmentExtensionInterfaceSchema
>

export const SalesDataShipmentItemExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-shipment-item-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemInterface',
  },
)

export type SalesDataShipmentItemExtensionInterface = Static<
  typeof SalesDataShipmentItemExtensionInterfaceSchema
>

export const SalesDataShipmentItemInterfaceSchema = Type.Object(
  {
    additional_data: Type.Optional(Type.String({ description: 'Additional data.' })),
    description: Type.Optional(Type.String({ description: 'Description.' })),
    entity_id: Type.Optional(Type.Integer({ description: 'Shipment item ID.' })),
    extension_attributes: Type.Optional(SalesDataShipmentItemExtensionInterfaceSchema),
    name: Type.Optional(Type.String({ description: 'Name.' })),
    order_item_id: Type.Integer({ description: 'Order item ID.' }),
    parent_id: Type.Optional(Type.Integer({ description: 'Parent ID.' })),
    price: Type.Optional(Type.Number({ description: 'Price.' })),
    product_id: Type.Optional(Type.Integer({ description: 'Product ID.' })),
    qty: Type.Number({ description: 'Quantity.' }),
    row_total: Type.Optional(Type.Number({ description: 'Row total.' })),
    sku: Type.Optional(Type.String({ description: 'SKU.' })),
    weight: Type.Optional(Type.Number({ description: 'Weight.' })),
  },
  {
    ref: 'sales-data-shipment-item-interface',
    description:
      'Shipment item interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A product is an item in a shipment.',
  },
)

export type SalesDataShipmentItemInterface = Static<typeof SalesDataShipmentItemInterfaceSchema>

export const SalesDataShipmentPackageExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-shipment-package-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageInterface',
  },
)

export type SalesDataShipmentPackageExtensionInterface = Static<
  typeof SalesDataShipmentPackageExtensionInterfaceSchema
>

export const SalesDataShipmentPackageInterfaceSchema = Type.Object(
  { extension_attributes: Type.Optional(SalesDataShipmentPackageExtensionInterfaceSchema) },
  {
    ref: 'sales-data-shipment-package-interface',
    description:
      'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  },
)

export type SalesDataShipmentPackageInterface = Static<
  typeof SalesDataShipmentPackageInterfaceSchema
>

export const SalesDataShipmentTrackExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-shipment-track-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackInterface',
  },
)

export type SalesDataShipmentTrackExtensionInterface = Static<
  typeof SalesDataShipmentTrackExtensionInterfaceSchema
>

export const SalesDataShipmentTrackInterfaceSchema = Type.Object(
  {
    carrier_code: Type.String({ description: 'Carrier code.' }),
    created_at: Type.Optional(Type.String({ description: 'Created-at timestamp.' })),
    description: Type.String({ description: 'Description.' }),
    entity_id: Type.Optional(Type.Integer({ description: 'Shipment package ID.' })),
    extension_attributes: Type.Optional(SalesDataShipmentTrackExtensionInterfaceSchema),
    order_id: Type.Integer({ description: 'The order_id for the shipment package.' }),
    parent_id: Type.Integer({ description: 'Parent ID.' }),
    qty: Type.Number({ description: 'Quantity.' }),
    title: Type.String({ description: 'Title.' }),
    track_number: Type.String({ description: 'Track number.' }),
    updated_at: Type.Optional(Type.String({ description: 'Updated-at timestamp.' })),
    weight: Type.Number({ description: 'Weight.' }),
  },
  {
    ref: 'sales-data-shipment-track-interface',
    description:
      'Shipment track interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. Merchants and customers can track shipments.',
  },
)

export type SalesDataShipmentTrackInterface = Static<typeof SalesDataShipmentTrackInterfaceSchema>

export const SalesDataShipmentInterfaceSchema = Type.Object(
  {
    billing_address_id: Type.Optional(Type.Integer({ description: 'Billing address ID.' })),
    comments: Type.Array(SalesDataShipmentCommentInterfaceSchema, {
      description: 'Array of comments.',
    }),
    created_at: Type.Optional(Type.String({ description: 'Created-at timestamp.' })),
    customer_id: Type.Optional(Type.Integer({ description: 'Customer ID.' })),
    email_sent: Type.Optional(Type.Integer({ description: 'Email-sent flag value.' })),
    entity_id: Type.Optional(Type.Integer({ description: 'Shipment ID.' })),
    extension_attributes: Type.Optional(SalesDataShipmentExtensionInterfaceSchema),
    increment_id: Type.Optional(Type.String({ description: 'Increment ID.' })),
    items: Type.Array(SalesDataShipmentItemInterfaceSchema, { description: 'Array of items.' }),
    order_id: Type.Integer({ description: 'Order ID.' }),
    packages: Type.Optional(
      Type.Array(SalesDataShipmentPackageInterfaceSchema, {
        description: 'Array of packages, if any. Otherwise, null.',
      }),
    ),
    shipment_status: Type.Optional(Type.Integer({ description: 'Shipment status.' })),
    shipping_address_id: Type.Optional(Type.Integer({ description: 'Shipping address ID.' })),
    shipping_label: Type.Optional(Type.String({ description: 'Shipping label.' })),
    store_id: Type.Optional(Type.Integer({ description: 'Store ID.' })),
    total_qty: Type.Optional(Type.Number({ description: 'Total quantity.' })),
    total_weight: Type.Optional(Type.Number({ description: 'Total weight.' })),
    tracks: Type.Array(SalesDataShipmentTrackInterfaceSchema, { description: 'Array of tracks.' }),
    updated_at: Type.Optional(Type.String({ description: 'Updated-at timestamp.' })),
  },
  {
    ref: 'sales-data-shipment-interface',
    description:
      'Shipment interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  },
)

export type SalesDataShipmentInterface = Static<typeof SalesDataShipmentInterfaceSchema>

export const SalesDataShipmentItemCreationExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-shipment-item-creation-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemCreationInterface',
  },
)

export type SalesDataShipmentItemCreationExtensionInterface = Static<
  typeof SalesDataShipmentItemCreationExtensionInterfaceSchema
>

export const SalesDataShipmentItemCreationInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(SalesDataShipmentItemCreationExtensionInterfaceSchema),
    order_item_id: Type.Integer({ description: 'Order item ID.' }),
    qty: Type.Number({ description: 'Quantity.' }),
  },
  {
    ref: 'sales-data-shipment-item-creation-interface',
    description:
      'Input argument for shipment item creation Interface ShipmentItemCreationInterface',
  },
)

export type SalesDataShipmentItemCreationInterface = Static<
  typeof SalesDataShipmentItemCreationInterfaceSchema
>

export const SalesDataShipmentPackageCreationExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-shipment-package-creation-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageCreationInterface',
  },
)

export type SalesDataShipmentPackageCreationExtensionInterface = Static<
  typeof SalesDataShipmentPackageCreationExtensionInterfaceSchema
>

export const SalesDataShipmentPackageCreationInterfaceSchema = Type.Object(
  { extension_attributes: Type.Optional(SalesDataShipmentPackageCreationExtensionInterfaceSchema) },
  {
    ref: 'sales-data-shipment-package-creation-interface',
    description:
      'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  },
)

export type SalesDataShipmentPackageCreationInterface = Static<
  typeof SalesDataShipmentPackageCreationInterfaceSchema
>

export const SalesDataShipmentSearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(SalesDataShipmentInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'sales-data-shipment-search-result-interface',
    description:
      'Shipment search result interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  },
)

export type SalesDataShipmentSearchResultInterface = Static<
  typeof SalesDataShipmentSearchResultInterfaceSchema
>

export const SalesDataShipmentTrackCreationExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-shipment-track-creation-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackCreationInterface',
  },
)

export type SalesDataShipmentTrackCreationExtensionInterface = Static<
  typeof SalesDataShipmentTrackCreationExtensionInterfaceSchema
>

export const SalesDataShipmentTrackCreationInterfaceSchema = Type.Object(
  {
    carrier_code: Type.String({ description: 'Carrier code.' }),
    extension_attributes: Type.Optional(SalesDataShipmentTrackCreationExtensionInterfaceSchema),
    title: Type.String({ description: 'Title.' }),
    track_number: Type.String({ description: 'Track number.' }),
  },
  {
    ref: 'sales-data-shipment-track-creation-interface',
    description: 'Shipment Track Creation interface.',
  },
)

export type SalesDataShipmentTrackCreationInterface = Static<
  typeof SalesDataShipmentTrackCreationInterfaceSchema
>

export const SalesDataTransactionExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-data-transaction-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TransactionInterface',
  },
)

export type SalesDataTransactionExtensionInterface = Static<
  typeof SalesDataTransactionExtensionInterfaceSchema
>

export const SalesDataTransactionInterfaceSchema = Type.Cyclic(
  {
    SalesDataTransactionInterfaceSchema: Type.Object(
      {
        additional_information: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Array of additional information. Otherwise, null.',
          }),
        ),
        child_transactions: Type.Array(Type.Ref('SalesDataTransactionInterfaceSchema'), {
          description: 'Array of child transactions.',
        }),
        created_at: Type.String({ description: 'Created-at timestamp.' }),
        extension_attributes: Type.Optional(SalesDataTransactionExtensionInterfaceSchema),
        is_closed: Type.Integer({ description: 'Is-closed flag value.' }),
        order_id: Type.Integer({ description: 'Order ID.' }),
        parent_id: Type.Optional(
          Type.Integer({ description: 'The parent ID for the transaction. Otherwise, null.' }),
        ),
        parent_txn_id: Type.String({ description: 'Parent transaction business ID.' }),
        payment_id: Type.Integer({ description: 'Payment ID.' }),
        transaction_id: Type.Integer({ description: 'Transaction ID.' }),
        txn_id: Type.String({ description: 'Transaction business ID.' }),
        txn_type: Type.String({ description: 'Transaction type.' }),
      },
      {
        description:
          'Transaction interface. A transaction is an interaction between a merchant and a customer such as a purchase, a credit, a refund, and so on.',
      },
    ),
  },
  'SalesDataTransactionInterfaceSchema',
  { ref: 'sales-data-transaction-interface' },
)

export type SalesDataTransactionInterface = Static<typeof SalesDataTransactionInterfaceSchema>

export const SalesDataTransactionSearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(SalesDataTransactionInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'sales-data-transaction-search-result-interface',
    description:
      'Transaction search result interface. A transaction is an interaction between a merchant and a customer such as a purchase, a credit, a refund, and so on.',
  },
)

export type SalesDataTransactionSearchResultInterface = Static<
  typeof SalesDataTransactionSearchResultInterfaceSchema
>

export const SalesRuleDataConditionExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-rule-data-condition-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\ConditionInterface',
  },
)

export type SalesRuleDataConditionExtensionInterface = Static<
  typeof SalesRuleDataConditionExtensionInterfaceSchema
>

export const SalesRuleDataConditionInterfaceSchema = Type.Cyclic(
  {
    SalesRuleDataConditionInterfaceSchema: Type.Object(
      {
        aggregator_type: Type.Optional(Type.String({ description: 'The aggregator type' })),
        attribute_name: Type.Optional(
          Type.String({ description: 'The attribute name of the condition' }),
        ),
        condition_type: Type.String({ description: 'Condition type' }),
        conditions: Type.Optional(
          Type.Array(Type.Ref('SalesRuleDataConditionInterfaceSchema'), {
            description: 'List of conditions',
          }),
        ),
        extension_attributes: Type.Optional(SalesRuleDataConditionExtensionInterfaceSchema),
        operator: Type.String({ description: 'The operator of the condition' }),
        value: Type.String({ description: 'The value of the condition' }),
      },
      { description: 'Interface ConditionInterface' },
    ),
  },
  'SalesRuleDataConditionInterfaceSchema',
  { ref: 'sales-rule-data-condition-interface' },
)

export type SalesRuleDataConditionInterface = Static<typeof SalesRuleDataConditionInterfaceSchema>

export const SalesRuleDataCouponExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-rule-data-coupon-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponInterface',
  },
)

export type SalesRuleDataCouponExtensionInterface = Static<
  typeof SalesRuleDataCouponExtensionInterfaceSchema
>

export const SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-rule-data-coupon-generation-spec-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponGenerationSpecInterface',
  },
)

export type SalesRuleDataCouponGenerationSpecExtensionInterface = Static<
  typeof SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema
>

export const SalesRuleDataCouponGenerationSpecInterfaceSchema = Type.Object(
  {
    delimiter: Type.Optional(Type.String({ description: 'The delimiter' })),
    delimiter_at_every: Type.Optional(
      Type.Integer({ description: 'The spacing where the delimiter should exist' }),
    ),
    extension_attributes: Type.Optional(SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema),
    format: Type.String({ description: 'Format of generated coupon code' }),
    length: Type.Integer({ description: 'Length of coupon code' }),
    prefix: Type.Optional(Type.String({ description: 'The prefix' })),
    quantity: Type.Integer({ description: 'Of coupons to generate' }),
    rule_id: Type.Integer({ description: 'The id of the rule associated with the coupon' }),
    suffix: Type.Optional(Type.String({ description: 'The suffix' })),
  },
  {
    ref: 'sales-rule-data-coupon-generation-spec-interface',
    description: 'CouponGenerationSpecInterface',
  },
)

export type SalesRuleDataCouponGenerationSpecInterface = Static<
  typeof SalesRuleDataCouponGenerationSpecInterfaceSchema
>

export const SalesRuleDataCouponInterfaceSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'Coupon code' })),
    coupon_id: Type.Optional(Type.Integer({ description: 'Coupon id' })),
    created_at: Type.Optional(Type.String({ description: 'When the coupon is created' })),
    expiration_date: Type.Optional(Type.String({ description: 'Expiration date' })),
    extension_attributes: Type.Optional(SalesRuleDataCouponExtensionInterfaceSchema),
    is_primary: Type.Boolean({
      description: "The coupon is primary coupon for the rule that it's associated with",
    }),
    rule_id: Type.Integer({ description: 'The id of the rule associated with the coupon' }),
    times_used: Type.Integer({ description: 'The number of times the coupon has been used' }),
    type: Type.Optional(Type.Integer({ description: 'Of coupon' })),
    usage_limit: Type.Optional(Type.Integer({ description: 'Usage limit' })),
    usage_per_customer: Type.Optional(Type.Integer({ description: 'Usage limit per customer' })),
  },
  { ref: 'sales-rule-data-coupon-interface', description: 'Interface CouponInterface' },
)

export type SalesRuleDataCouponInterface = Static<typeof SalesRuleDataCouponInterfaceSchema>

export const SalesRuleDataCouponMassDeleteResultInterfaceSchema = Type.Object(
  {
    failed_items: Type.Array(Type.String(), { description: 'List of failed items.' }),
    missing_items: Type.Array(Type.String(), { description: 'List of missing items.' }),
  },
  {
    ref: 'sales-rule-data-coupon-mass-delete-result-interface',
    description: 'Coupon mass delete results interface.',
  },
)

export type SalesRuleDataCouponMassDeleteResultInterface = Static<
  typeof SalesRuleDataCouponMassDeleteResultInterfaceSchema
>

export const SalesRuleDataCouponSearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(SalesRuleDataCouponInterfaceSchema, { description: 'Rules.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  { ref: 'sales-rule-data-coupon-search-result-interface', description: '' },
)

export type SalesRuleDataCouponSearchResultInterface = Static<
  typeof SalesRuleDataCouponSearchResultInterfaceSchema
>

export const SalesRuleDataRuleExtensionInterfaceSchema = Type.Object(
  { reward_points_delta: Type.Optional(Type.Integer()) },
  {
    ref: 'sales-rule-data-rule-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleInterface',
  },
)

export type SalesRuleDataRuleExtensionInterface = Static<
  typeof SalesRuleDataRuleExtensionInterfaceSchema
>

export const SalesRuleDataRuleLabelExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'sales-rule-data-rule-label-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleLabelInterface',
  },
)

export type SalesRuleDataRuleLabelExtensionInterface = Static<
  typeof SalesRuleDataRuleLabelExtensionInterfaceSchema
>

export const SalesRuleDataRuleLabelInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(SalesRuleDataRuleLabelExtensionInterfaceSchema),
    store_id: Type.Integer({ description: 'StoreId' }),
    store_label: Type.String({ description: 'The label for the store' }),
  },
  { ref: 'sales-rule-data-rule-label-interface', description: 'Interface RuleLabelInterface' },
)

export type SalesRuleDataRuleLabelInterface = Static<typeof SalesRuleDataRuleLabelInterfaceSchema>

export const SalesRuleDataRuleInterfaceSchema = Type.Object(
  {
    action_condition: Type.Optional(SalesRuleDataConditionInterfaceSchema),
    apply_to_shipping: Type.Boolean({ description: 'The rule applies to shipping' }),
    condition: Type.Optional(SalesRuleDataConditionInterfaceSchema),
    coupon_type: Type.String({ description: 'Coupon type' }),
    customer_group_ids: Type.Array(Type.Integer(), {
      description: 'Ids of customer groups that the rule applies to',
    }),
    description: Type.Optional(Type.String({ description: 'Description' })),
    discount_amount: Type.Number({ description: 'Discount amount' }),
    discount_qty: Type.Optional(Type.Number({ description: 'Maximum qty discount is applied' })),
    discount_step: Type.Integer({ description: 'Discount step' }),
    extension_attributes: Type.Optional(SalesRuleDataRuleExtensionInterfaceSchema),
    from_date: Type.Optional(
      Type.String({ description: 'The start date when the coupon is active' }),
    ),
    is_active: Type.Boolean({ description: 'The coupon is active' }),
    is_advanced: Type.Boolean({ description: 'Is this field needed' }),
    is_rss: Type.Boolean({ description: 'Whether the rule is in RSS' }),
    name: Type.Optional(Type.String({ description: 'Rule name' })),
    product_ids: Type.Optional(Type.Array(Type.Integer(), { description: 'Product ids' })),
    rule_id: Type.Optional(Type.Integer({ description: 'Rule id' })),
    simple_action: Type.Optional(Type.String({ description: 'Simple action of the rule' })),
    simple_free_shipping: Type.Optional(Type.String({ description: 'To grant free shipping' })),
    sort_order: Type.Integer({ description: 'Sort order' }),
    stop_rules_processing: Type.Boolean({ description: 'To stop rule processing' }),
    store_labels: Type.Optional(
      Type.Array(SalesRuleDataRuleLabelInterfaceSchema, { description: 'Display label' }),
    ),
    times_used: Type.Integer({ description: 'How many times the rule has been used' }),
    to_date: Type.Optional(Type.String({ description: 'The end date when the coupon is active' })),
    use_auto_generation: Type.Boolean({ description: 'To auto generate coupon' }),
    uses_per_coupon: Type.Integer({ description: 'Limit of uses per coupon' }),
    uses_per_customer: Type.Integer({ description: 'Number of uses per customer' }),
    website_ids: Type.Array(Type.Integer(), {
      description: 'A list of websites the rule applies to',
    }),
  },
  { ref: 'sales-rule-data-rule-interface', description: 'Interface RuleInterface' },
)

export type SalesRuleDataRuleInterface = Static<typeof SalesRuleDataRuleInterfaceSchema>

export const SalesRuleDataRuleSearchResultInterfaceSchema = Type.Object(
  {
    items: Type.Array(SalesRuleDataRuleInterfaceSchema, { description: 'Rules.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  { ref: 'sales-rule-data-rule-search-result-interface', description: '' },
)

export type SalesRuleDataRuleSearchResultInterface = Static<
  typeof SalesRuleDataRuleSearchResultInterfaceSchema
>

export const SharedCatalogDataSharedCatalogInterfaceSchema = Type.Object(
  {
    created_at: Type.String({ description: 'Created time for Shared Catalog.' }),
    created_by: Type.Integer({ description: 'Admin id for Shared Catalog.' }),
    customer_group_id: Type.Integer({ description: 'Customer Group Id.' }),
    description: Type.String({ description: 'Shared Catalog description.' }),
    id: Type.Optional(Type.Integer({ description: 'ID.' })),
    name: Type.String({ description: 'Shared Catalog name.' }),
    store_id: Type.Integer({ description: 'Store id for Shared Catalog.' }),
    tax_class_id: Type.Integer({ description: 'Tax class id.' }),
    type: Type.Integer({ description: 'Shared Catalog type.' }),
  },
  {
    ref: 'shared-catalog-data-shared-catalog-interface',
    description: 'SharedCatalogInterface interface.',
  },
)

export type SharedCatalogDataSharedCatalogInterface = Static<
  typeof SharedCatalogDataSharedCatalogInterfaceSchema
>

export const SharedCatalogDataSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(SharedCatalogDataSharedCatalogInterfaceSchema, {
      description: 'Shared Catalog list.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'shared-catalog-data-search-results-interface',
    description: 'Interface for Shared Catalog search results.',
  },
)

export type SharedCatalogDataSearchResultsInterface = Static<
  typeof SharedCatalogDataSearchResultsInterfaceSchema
>

export const StoreDataGroupExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'store-data-group-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\GroupInterface',
  },
)

export type StoreDataGroupExtensionInterface = Static<typeof StoreDataGroupExtensionInterfaceSchema>

export const StoreDataGroupInterfaceSchema = Type.Object(
  {
    code: Type.String({ description: 'Group code.' }),
    default_store_id: Type.Integer(),
    extension_attributes: Type.Optional(StoreDataGroupExtensionInterfaceSchema),
    id: Type.Integer(),
    name: Type.String(),
    root_category_id: Type.Integer(),
    website_id: Type.Integer(),
  },
  { ref: 'store-data-group-interface', description: 'Group interface' },
)

export type StoreDataGroupInterface = Static<typeof StoreDataGroupInterfaceSchema>

export const StoreDataStoreConfigExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'store-data-store-config-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreConfigInterface',
  },
)

export type StoreDataStoreConfigExtensionInterface = Static<
  typeof StoreDataStoreConfigExtensionInterfaceSchema
>

export const StoreDataStoreConfigInterfaceSchema = Type.Object(
  {
    base_currency_code: Type.String({ description: 'Base currency code' }),
    base_link_url: Type.String({ description: 'Base link URL for the store' }),
    base_media_url: Type.String({ description: 'Base media URL for the store' }),
    base_static_url: Type.String({ description: 'Base static URL for the store' }),
    base_url: Type.String({ description: 'Base URL for the store' }),
    code: Type.String({ description: 'Store code' }),
    default_display_currency_code: Type.String({ description: 'Default display currency code' }),
    extension_attributes: Type.Optional(StoreDataStoreConfigExtensionInterfaceSchema),
    id: Type.Integer({ description: 'Store id' }),
    locale: Type.String({ description: 'Store locale' }),
    secure_base_link_url: Type.String({ description: 'Secure base link URL for the store' }),
    secure_base_media_url: Type.String({ description: 'Secure base media URL for the store' }),
    secure_base_static_url: Type.String({ description: 'Secure base static URL for the store' }),
    secure_base_url: Type.String({ description: 'Secure base URL for the store' }),
    timezone: Type.String({ description: 'Timezone of the store' }),
    website_id: Type.Integer({ description: 'Website id of the store' }),
    weight_unit: Type.String({ description: 'The unit of weight' }),
  },
  { ref: 'store-data-store-config-interface', description: 'StoreConfig interface' },
)

export type StoreDataStoreConfigInterface = Static<typeof StoreDataStoreConfigInterfaceSchema>

export const StoreDataStoreExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'store-data-store-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreInterface',
  },
)

export type StoreDataStoreExtensionInterface = Static<typeof StoreDataStoreExtensionInterfaceSchema>

export const StoreDataStoreInterfaceSchema = Type.Object(
  {
    code: Type.String(),
    extension_attributes: Type.Optional(StoreDataStoreExtensionInterfaceSchema),
    id: Type.Integer(),
    name: Type.String({ description: 'Store name' }),
    store_group_id: Type.Integer(),
    website_id: Type.Integer(),
  },
  { ref: 'store-data-store-interface', description: 'Store interface' },
)

export type StoreDataStoreInterface = Static<typeof StoreDataStoreInterfaceSchema>

export const StoreDataWebsiteExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'store-data-website-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\WebsiteInterface',
  },
)

export type StoreDataWebsiteExtensionInterface = Static<
  typeof StoreDataWebsiteExtensionInterfaceSchema
>

export const StoreDataWebsiteInterfaceSchema = Type.Object(
  {
    code: Type.String(),
    default_group_id: Type.Integer(),
    extension_attributes: Type.Optional(StoreDataWebsiteExtensionInterfaceSchema),
    id: Type.Integer(),
    name: Type.String({ description: 'Website name' }),
  },
  { ref: 'store-data-website-interface', description: 'Website interface' },
)

export type StoreDataWebsiteInterface = Static<typeof StoreDataWebsiteInterfaceSchema>

export const TaxDataTaxClassExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'tax-data-tax-class-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxClassInterface',
  },
)

export type TaxDataTaxClassExtensionInterface = Static<
  typeof TaxDataTaxClassExtensionInterfaceSchema
>

export const TaxDataTaxClassInterfaceSchema = Type.Object(
  {
    class_id: Type.Optional(Type.Integer({ description: 'Tax class ID.' })),
    class_name: Type.String({ description: 'Tax class name.' }),
    class_type: Type.String({ description: 'Tax class type.' }),
    extension_attributes: Type.Optional(TaxDataTaxClassExtensionInterfaceSchema),
  },
  { ref: 'tax-data-tax-class-interface', description: 'Tax class interface.' },
)

export type TaxDataTaxClassInterface = Static<typeof TaxDataTaxClassInterfaceSchema>

export const TaxDataTaxClassSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(TaxDataTaxClassInterfaceSchema, { description: 'Items' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'tax-data-tax-class-search-results-interface',
    description: 'Interface for tax class search results.',
  },
)

export type TaxDataTaxClassSearchResultsInterface = Static<
  typeof TaxDataTaxClassSearchResultsInterfaceSchema
>

export const TaxDataTaxRateExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'tax-data-tax-rate-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateInterface',
  },
)

export type TaxDataTaxRateExtensionInterface = Static<typeof TaxDataTaxRateExtensionInterfaceSchema>

export const TaxDataTaxRateTitleExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'tax-data-tax-rate-title-extension-interface',
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateTitleInterface',
  },
)

export type TaxDataTaxRateTitleExtensionInterface = Static<
  typeof TaxDataTaxRateTitleExtensionInterfaceSchema
>

export const TaxDataTaxRateTitleInterfaceSchema = Type.Object(
  {
    extension_attributes: Type.Optional(TaxDataTaxRateTitleExtensionInterfaceSchema),
    store_id: Type.String({ description: 'Store id' }),
    value: Type.String({ description: 'Title value' }),
  },
  { ref: 'tax-data-tax-rate-title-interface', description: 'Tax rate title interface.' },
)

export type TaxDataTaxRateTitleInterface = Static<typeof TaxDataTaxRateTitleInterfaceSchema>

export const TaxDataTaxRateInterfaceSchema = Type.Object(
  {
    code: Type.String({ description: 'Tax rate code' }),
    extension_attributes: Type.Optional(TaxDataTaxRateExtensionInterfaceSchema),
    id: Type.Optional(Type.Integer({ description: 'Id' })),
    rate: Type.Number({ description: 'Tax rate in percentage' }),
    region_name: Type.Optional(Type.String({ description: 'Region name' })),
    tax_country_id: Type.String({ description: 'Country id' }),
    tax_postcode: Type.Optional(Type.String({ description: 'Postcode' })),
    tax_region_id: Type.Optional(Type.Integer({ description: 'Region id' })),
    titles: Type.Optional(
      Type.Array(TaxDataTaxRateTitleInterfaceSchema, { description: 'Tax rate titles' }),
    ),
    zip_from: Type.Optional(Type.Integer({ description: 'Zip range from' })),
    zip_is_range: Type.Optional(Type.Integer({ description: 'Zip is range' })),
    zip_to: Type.Optional(Type.Integer({ description: 'Zip range to' })),
  },
  { ref: 'tax-data-tax-rate-interface', description: 'Tax rate interface.' },
)

export type TaxDataTaxRateInterface = Static<typeof TaxDataTaxRateInterfaceSchema>

export const TaxDataTaxRateSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(TaxDataTaxRateInterfaceSchema, { description: 'Items' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'tax-data-tax-rate-search-results-interface',
    description: 'Interface for tax rate search results.',
  },
)

export type TaxDataTaxRateSearchResultsInterface = Static<
  typeof TaxDataTaxRateSearchResultsInterfaceSchema
>

export const TaxDataTaxRuleExtensionInterfaceSchema = Type.Object(
  {},
  {
    ref: 'tax-data-tax-rule-extension-interface',
    description: 'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRuleInterface',
  },
)

export type TaxDataTaxRuleExtensionInterface = Static<typeof TaxDataTaxRuleExtensionInterfaceSchema>

export const TaxDataTaxRuleInterfaceSchema = Type.Object(
  {
    calculate_subtotal: Type.Optional(Type.Boolean({ description: 'Calculate subtotal.' })),
    code: Type.String({ description: 'Tax rule code' }),
    customer_tax_class_ids: Type.Array(Type.Integer(), { description: 'Customer tax class id' }),
    extension_attributes: Type.Optional(TaxDataTaxRuleExtensionInterfaceSchema),
    id: Type.Optional(Type.Integer({ description: 'Id' })),
    position: Type.Integer({ description: 'Sort order.' }),
    priority: Type.Integer({ description: 'Priority' }),
    product_tax_class_ids: Type.Array(Type.Integer(), { description: 'Product tax class id' }),
    tax_rate_ids: Type.Array(Type.Integer(), { description: 'Tax rate ids' }),
  },
  { ref: 'tax-data-tax-rule-interface', description: 'Tax rule interface.' },
)

export type TaxDataTaxRuleInterface = Static<typeof TaxDataTaxRuleInterfaceSchema>

export const TaxDataTaxRuleSearchResultsInterfaceSchema = Type.Object(
  {
    items: Type.Array(TaxDataTaxRuleInterfaceSchema, { description: 'Items' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: Type.Integer({ description: 'Total count.' }),
  },
  {
    ref: 'tax-data-tax-rule-search-results-interface',
    description: 'Interface for tax rule search results.',
  },
)

export type TaxDataTaxRuleSearchResultsInterface = Static<
  typeof TaxDataTaxRuleSearchResultsInterfaceSchema
>

export const TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema = Type.Object(
  {
    city: Type.String(),
    collection_point_id: Type.String(),
    country: Type.String(),
    entity_id: Type.Integer(),
    name: Type.String(),
    opening_hours: Type.Array(Type.String()),
    postcode: Type.String(),
    recipient_address_id: Type.Integer(),
    region: Type.String(),
    selected: Type.Boolean(),
    shipping_experiences: Type.Array(Type.String()),
    street: Type.Array(Type.String()),
  },
  {
    ref: 'temando-shipping-data-collection-point-quote-collection-point-interface',
    description: 'Temando Quote Collection Point Interface – Checkout/Quoting',
  },
)

export type TemandoShippingDataCollectionPointQuoteCollectionPointInterface = Static<
  typeof TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema
>

export const TemandoShippingDataCollectionPointSearchRequestInterfaceSchema = Type.Object(
  {
    country_id: Type.String(),
    pending: Type.Boolean(),
    postcode: Type.String(),
    shipping_address_id: Type.Integer(),
  },
  {
    ref: 'temando-shipping-data-collection-point-search-request-interface',
    description: 'Temando Collection Point Search Request Interface',
  },
)

export type TemandoShippingDataCollectionPointSearchRequestInterface = Static<
  typeof TemandoShippingDataCollectionPointSearchRequestInterfaceSchema
>

export const AmazonPaymentAddressManagementV1GetBillingAddressPutAmazonpaymentaddressmanagementv1getbillingaddressputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(toStandardSchemaV1(Type.Object({ addressConsentToken: Type.String() }))),
      },
      'application/xml': {
        schema: resolver(toStandardSchemaV1(Type.Object({ addressConsentToken: Type.String() }))),
      },
    },
  }
export const BundleProductLinkManagementV1SaveChildPutBundleproductlinkmanagementv1savechildputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ linkedProduct: BundleDataLinkInterfaceSchema })),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ linkedProduct: BundleDataLinkInterfaceSchema })),
        ),
      },
    },
  }
export const BundleProductOptionManagementV1SavePostBundleproductoptionmanagementv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ option: BundleDataOptionInterfaceSchema })),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ option: BundleDataOptionInterfaceSchema })),
        ),
      },
    },
  }
export const CatalogBasePriceStorageV1GetPostCatalogbasepricestoragev1getpostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ skus: Type.Array(Type.String()) }))),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(Type.Object({ skus: Type.Array(Type.String()) }))),
    },
  },
}
export const CatalogCategoryLinkRepositoryV1SavePostCatalogcategorylinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CatalogCategoryRepositoryV1SavePostCatalogcategoryrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ category: CatalogDataCategoryInterfaceSchema })),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ category: CatalogDataCategoryInterfaceSchema })),
        ),
      },
    },
  }
export const CatalogProductAttributeGroupRepositoryV1SavePostCatalogproductattributegrouprepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ group: EavDataAttributeGroupInterfaceSchema })),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ group: EavDataAttributeGroupInterfaceSchema })),
        ),
      },
    },
  }
export const CatalogProductAttributeMediaGalleryManagementV1CreatePostCatalogproductattributemediagallerymanagementv1createpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CatalogProductAttributeRepositoryV1SavePostCatalogproductattributerepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ attribute: CatalogDataProductAttributeInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ attribute: CatalogDataProductAttributeInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CatalogProductCustomOptionRepositoryV1SavePostCatalogproductcustomoptionrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ option: CatalogDataProductCustomOptionInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ option: CatalogDataProductCustomOptionInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CatalogProductRepositoryV1SavePostCatalogproductrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            product: CatalogDataProductInterfaceSchema,
            saveOptions: Type.Optional(Type.Boolean()),
          }),
        ),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            product: CatalogDataProductInterfaceSchema,
            saveOptions: Type.Optional(Type.Boolean()),
          }),
        ),
      ),
    },
  },
}
export const CatalogProductWebsiteLinkRepositoryV1SavePostCatalogproductwebsitelinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CatalogSpecialPriceStorageV1UpdatePostCatalogspecialpricestoragev1updatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ prices: Type.Array(CatalogDataSpecialPriceInterfaceSchema) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ prices: Type.Array(CatalogDataSpecialPriceInterfaceSchema) }),
          ),
        ),
      },
    },
  }
export const CatalogTierPriceStorageV1UpdatePostCatalogtierpricestoragev1updatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ prices: Type.Array(CatalogDataTierPriceInterfaceSchema) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ prices: Type.Array(CatalogDataTierPriceInterfaceSchema) }),
          ),
        ),
      },
    },
  }
export const CheckoutGuestPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutguestpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              billingAddress: Type.Optional(QuoteDataAddressInterfaceSchema),
              email: Type.String(),
              paymentMethod: QuoteDataPaymentInterfaceSchema,
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              billingAddress: Type.Optional(QuoteDataAddressInterfaceSchema),
              email: Type.String(),
              paymentMethod: QuoteDataPaymentInterfaceSchema,
            }),
          ),
        ),
      },
    },
  }
export const CheckoutPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              billingAddress: Type.Optional(QuoteDataAddressInterfaceSchema),
              paymentMethod: QuoteDataPaymentInterfaceSchema,
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              billingAddress: Type.Optional(QuoteDataAddressInterfaceSchema),
              paymentMethod: QuoteDataPaymentInterfaceSchema,
            }),
          ),
        ),
      },
    },
  }
export const CheckoutShippingInformationManagementV1SaveAddressInformationPostCheckoutshippinginformationmanagementv1saveaddressinformationpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CheckoutTotalsInformationManagementV1CalculatePostCheckouttotalsinformationmanagementv1calculatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CmsBlockRepositoryV1SavePostCmsblockrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ block: CmsDataBlockInterfaceSchema }))),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(Type.Object({ block: CmsDataBlockInterfaceSchema }))),
    },
  },
}
export const CmsPageRepositoryV1SavePostCmspagerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ page: CmsDataPageInterfaceSchema }))),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(Type.Object({ page: CmsDataPageInterfaceSchema }))),
    },
  },
}
export const CompanyCompanyRepositoryV1SavePostCompanycompanyrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ company: CompanyDataCompanyInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ company: CompanyDataCompanyInterfaceSchema })),
      ),
    },
  },
}
export const CompanyCreditCreditBalanceManagementV1DecreasePostCompanycreditcreditbalancemanagementv1decreasepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              comment: Type.Optional(Type.String({ description: '[optional]' })),
              currency: Type.String(),
              operationType: Type.Integer(),
              options: Type.Optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
              value: Type.Number(),
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              comment: Type.Optional(Type.String({ description: '[optional]' })),
              currency: Type.String(),
              operationType: Type.Integer(),
              options: Type.Optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
              value: Type.Number(),
            }),
          ),
        ),
      },
    },
  }
export const CompanyRoleRepositoryV1SavePostCompanyrolerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ role: CompanyDataRoleInterfaceSchema }))),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(Type.Object({ role: CompanyDataRoleInterfaceSchema }))),
    },
  },
}
export const CompanyTeamRepositoryV1CreatePostCompanyteamrepositoryv1createpostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ team: CompanyDataTeamInterfaceSchema }))),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(Type.Object({ team: CompanyDataTeamInterfaceSchema }))),
    },
  },
}
export const ConfigurableProductOptionRepositoryV1SavePostConfigurableproductoptionrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ option: ConfigurableProductDataOptionInterfaceSchema })),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ option: ConfigurableProductDataOptionInterfaceSchema })),
        ),
      },
    },
  }
export const CustomerAccountManagementV1ActivateByIdPutCustomeraccountmanagementv1activatebyidputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(toStandardSchemaV1(Type.Object({ confirmationKey: Type.String() }))),
      },
      'application/xml': {
        schema: resolver(toStandardSchemaV1(Type.Object({ confirmationKey: Type.String() }))),
      },
    },
  }
export const CustomerCustomerRepositoryV1SavePutCustomercustomerrepositoryv1saveputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              customer: CustomerDataCustomerInterfaceSchema,
              passwordHash: Type.Optional(Type.String()),
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              customer: CustomerDataCustomerInterfaceSchema,
              passwordHash: Type.Optional(Type.String()),
            }),
          ),
        ),
      },
    },
  }
export const CustomerGroupRepositoryV1SavePostCustomergrouprepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ group: CustomerDataGroupInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ group: CustomerDataGroupInterfaceSchema })),
      ),
    },
  },
}
export const DownloadableLinkRepositoryV1SavePostDownloadablelinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              isGlobalScopeContent: Type.Optional(Type.Boolean()),
              link: DownloadableDataLinkInterfaceSchema,
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              isGlobalScopeContent: Type.Optional(Type.Boolean()),
              link: DownloadableDataLinkInterfaceSchema,
            }),
          ),
        ),
      },
    },
  }
export const DownloadableSampleRepositoryV1SavePostDownloadablesamplerepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              isGlobalScopeContent: Type.Optional(Type.Boolean()),
              sample: DownloadableDataSampleInterfaceSchema,
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              isGlobalScopeContent: Type.Optional(Type.Boolean()),
              sample: DownloadableDataSampleInterfaceSchema,
            }),
          ),
        ),
      },
    },
  }
export const EavAttributeSetRepositoryV1SavePutEavattributesetrepositoryv1saveputbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ attributeSet: EavDataAttributeSetInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ attributeSet: EavDataAttributeSetInterfaceSchema })),
      ),
    },
  },
}
export const GiftCardAccountGuestGiftCardAccountManagementV1AddGiftCardPostGiftcardaccountguestgiftcardaccountmanagementv1addgiftcardpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const GiftMessageCartRepositoryV1SavePostGiftmessagecartrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
        ),
      },
    },
  }
export const GiftRegistryShippingMethodManagementV1EstimateByRegistryIdPostGiftregistryshippingmethodmanagementv1estimatebyregistryidpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ registryId: Type.Integer({ description: 'The estimate registry id' }) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ registryId: Type.Integer({ description: 'The estimate registry id' }) }),
          ),
        ),
      },
    },
  }
export const GiftWrappingWrappingRepositoryV1SavePostGiftwrappingwrappingrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              data: GiftWrappingDataWrappingInterfaceSchema,
              storeId: Type.Optional(Type.Integer()),
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              data: GiftWrappingDataWrappingInterfaceSchema,
              storeId: Type.Optional(Type.Integer()),
            }),
          ),
        ),
      },
    },
  }
export const IntegrationAdminTokenServiceV1CreateAdminAccessTokenPostIntegrationadmintokenservicev1createadminaccesstokenpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ password: Type.String(), username: Type.String() })),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ password: Type.String(), username: Type.String() })),
        ),
      },
    },
  }
export const QuoteBillingAddressManagementV1AssignPostQuotebillingaddressmanagementv1assignpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              address: QuoteDataAddressInterfaceSchema,
              useForShipping: Type.Optional(Type.Boolean()),
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              address: QuoteDataAddressInterfaceSchema,
              useForShipping: Type.Optional(Type.Boolean()),
            }),
          ),
        ),
      },
    },
  }
export const QuoteCartItemRepositoryV1SavePostQuotecartitemrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ cartItem: QuoteDataCartItemInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ cartItem: QuoteDataCartItemInterfaceSchema })),
      ),
    },
  },
}
export const QuoteCartManagementV1AssignCustomerPutQuotecartmanagementv1assigncustomerputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              customerId: Type.Integer({ description: 'The customer ID.' }),
              storeId: Type.Integer(),
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              customerId: Type.Integer({ description: 'The customer ID.' }),
              storeId: Type.Integer(),
            }),
          ),
        ),
      },
    },
  }
export const QuoteCartManagementV1PlaceOrderPutQuotecartmanagementv1placeorderputbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ paymentMethod: Type.Optional(QuoteDataPaymentInterfaceSchema) }),
        ),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ paymentMethod: Type.Optional(QuoteDataPaymentInterfaceSchema) }),
        ),
      ),
    },
  },
}
export const QuoteCartRepositoryV1SavePutQuotecartrepositoryv1saveputbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ quote: QuoteDataCartInterfaceSchema }))),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(Type.Object({ quote: QuoteDataCartInterfaceSchema }))),
    },
  },
}
export const QuoteCartTotalManagementV1CollectTotalsPutQuotecarttotalmanagementv1collecttotalsputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              additionalData: Type.Optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
              paymentMethod: QuoteDataPaymentInterfaceSchema,
              shippingCarrierCode: Type.Optional(Type.String({ description: 'The carrier code.' })),
              shippingMethodCode: Type.Optional(
                Type.String({ description: 'The shipping method code.' }),
              ),
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({
              additionalData: Type.Optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
              paymentMethod: QuoteDataPaymentInterfaceSchema,
              shippingCarrierCode: Type.Optional(Type.String({ description: 'The carrier code.' })),
              shippingMethodCode: Type.Optional(
                Type.String({ description: 'The shipping method code.' }),
              ),
            }),
          ),
        ),
      },
    },
  }
export const QuotePaymentMethodManagementV1SetPutQuotepaymentmethodmanagementv1setputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ method: QuoteDataPaymentInterfaceSchema })),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ method: QuoteDataPaymentInterfaceSchema })),
        ),
      },
    },
  }
export const QuoteShipmentEstimationV1EstimateByExtendedAddressPostQuoteshipmentestimationv1estimatebyextendedaddresspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ address: QuoteDataAddressInterfaceSchema })),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ address: QuoteDataAddressInterfaceSchema })),
        ),
      },
    },
  }
export const QuoteShippingMethodManagementV1EstimateByAddressIdPostQuoteshippingmethodmanagementv1estimatebyaddressidpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ addressId: Type.Integer({ description: 'The estimate address id' }) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ addressId: Type.Integer({ description: 'The estimate address id' }) }),
          ),
        ),
      },
    },
  }
export const RmaRmaManagementV1SaveRmaPostRmarmamanagementv1savermapostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ rmaDataObject: RmaDataRmaInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ rmaDataObject: RmaDataRmaInterfaceSchema })),
      ),
    },
  },
}
export const SalesOrderRepositoryV1SavePostSalesorderrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ entity: SalesDataOrderInterfaceSchema }))),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(Type.Object({ entity: SalesDataOrderInterfaceSchema }))),
    },
  },
}
export const SalesRuleCouponRepositoryV1SavePostSalesrulecouponrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ coupon: SalesRuleDataCouponInterfaceSchema })),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ coupon: SalesRuleDataCouponInterfaceSchema })),
        ),
      },
    },
  }
export const SalesRuleRuleRepositoryV1SavePostSalesrulerulerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ rule: SalesRuleDataRuleInterfaceSchema }))),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(Type.Object({ rule: SalesRuleDataRuleInterfaceSchema }))),
    },
  },
}
export const SharedCatalogCategoryManagementV1AssignCategoriesPostSharedcatalogcategorymanagementv1assigncategoriespostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ categories: Type.Array(CatalogDataCategoryInterfaceSchema) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ categories: Type.Array(CatalogDataCategoryInterfaceSchema) }),
          ),
        ),
      },
    },
  }
export const SharedCatalogCompanyManagementV1AssignCompaniesPostSharedcatalogcompanymanagementv1assigncompaniespostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ companies: Type.Array(CompanyDataCompanyInterfaceSchema) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ companies: Type.Array(CompanyDataCompanyInterfaceSchema) }),
          ),
        ),
      },
    },
  }
export const SharedCatalogProductManagementV1AssignProductsPostSharedcatalogproductmanagementv1assignproductspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ products: Type.Array(CatalogDataProductInterfaceSchema) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ products: Type.Array(CatalogDataProductInterfaceSchema) }),
          ),
        ),
      },
    },
  }
export const SharedCatalogSharedCatalogRepositoryV1SavePostSharedcatalogsharedcatalogrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const TaxTaxClassRepositoryV1SavePostTaxtaxclassrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ taxClass: TaxDataTaxClassInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ taxClass: TaxDataTaxClassInterfaceSchema })),
      ),
    },
  },
}
export const TaxTaxRateRepositoryV1SavePostTaxtaxraterepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ taxRate: TaxDataTaxRateInterfaceSchema }))),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(Type.Object({ taxRate: TaxDataTaxRateInterfaceSchema }))),
    },
  },
}
export const TaxTaxRuleRepositoryV1SavePostTaxtaxrulerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ rule: TaxDataTaxRuleInterfaceSchema }))),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(Type.Object({ rule: TaxDataTaxRuleInterfaceSchema }))),
    },
  },
}
export const TemandoShippingCollectionPointCartCollectionPointManagementV1SaveSearchRequestPutTemandoshippingcollectionpointcartcollectionpointmanagementv1savesearchrequestputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ countryId: Type.String(), postcode: Type.String() })),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(Type.Object({ countryId: Type.String(), postcode: Type.String() })),
        ),
      },
    },
  }
export const TemandoShippingCollectionPointCartCollectionPointManagementV1SelectCollectionPointPostTemandoshippingcollectionpointcartcollectionpointmanagementv1selectcollectionpointpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(toStandardSchemaV1(Type.Object({ entityId: Type.Integer() }))),
      },
      'application/xml': {
        schema: resolver(toStandardSchemaV1(Type.Object({ entityId: Type.Integer() }))),
      },
    },
  }
export const TemandoShippingQuoteCartCheckoutFieldManagementV1SaveCheckoutFieldsPostTemandoshippingquotecartcheckoutfieldmanagementv1savecheckoutfieldspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ serviceSelection: Type.Array(FrameworkAttributeInterfaceSchema) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          toStandardSchemaV1(
            Type.Object({ serviceSelection: Type.Array(FrameworkAttributeInterfaceSchema) }),
          ),
        ),
      },
    },
  }
export const TemandoShippingQuoteCartDeliveryOptionManagementV1SavePostTemandoshippingquotecartdeliveryoptionmanagementv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(toStandardSchemaV1(Type.Object({ selectedOption: Type.String() }))),
      },
      'application/xml': {
        schema: resolver(toStandardSchemaV1(Type.Object({ selectedOption: Type.String() }))),
      },
    },
  }
