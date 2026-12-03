import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AnalyticsDataLinkInterfaceSchema = z
  .object({ initialization_vector: z.string(), url: z.string() })
  .meta({
    description:
      'Interface LinkInterface Represents link with collected data and initialized vector for decryption.',
  })

export type AnalyticsDataLinkInterface = z.infer<typeof AnalyticsDataLinkInterfaceSchema>

export const AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\BulkSummaryInterface',
  })

export type AsynchronousOperationsDataBulkSummaryExtensionInterface = z.infer<
  typeof AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema
>

export const AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema = z
  .object({
    error_code: z.int().meta({ description: 'Error code' }),
    id: z.int().meta({ description: 'Id' }),
    result_message: z.string().meta({ description: 'Result message' }),
    status: z.int().meta({ description: 'Operation status' }),
  })
  .meta({
    description:
      "Getter Class OperationsStatusInterface Instead of OperationInterface this class don't provide all operation data and not responsive to set any data, just to get operation data without serialized_data and result_serialized_data",
  })

export type AsynchronousOperationsDataSummaryOperationStatusInterface = z.infer<
  typeof AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema
>

export const AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema = z
  .object({
    bulk_id: z.string().meta({ description: 'Bulk uuid' }),
    description: z.string().meta({ description: 'Bulk description' }),
    extension_attributes:
      AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema.exactOptional(),
    operation_count: z
      .int()
      .meta({ description: 'Total number of operations scheduled in scope of this bulk' }),
    operations_list: z
      .array(AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema)
      .meta({ description: 'List of operation with statuses (short data).' }),
    start_time: z.string().meta({ description: 'Bulk scheduled time' }),
    user_id: z.int().meta({ description: 'User id' }),
  })
  .meta({
    description:
      'Interface BulkStatusInterface Bulk summary data with list of operations items summary data.',
  })

export type AsynchronousOperationsDataBulkOperationsStatusInterface = z.infer<
  typeof AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema
>

export const AsynchronousOperationsDataOperationExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\OperationInterface',
  })

export type AsynchronousOperationsDataOperationExtensionInterface = z.infer<
  typeof AsynchronousOperationsDataOperationExtensionInterfaceSchema
>

export const AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema = z
  .object({
    bulk_uuid: z.string().meta({ description: 'Bulk uuid' }),
    error_code: z.int().meta({ description: 'Error code' }),
    extension_attributes:
      AsynchronousOperationsDataOperationExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'Id' }),
    result_message: z.string().meta({ description: 'Result message' }),
    result_serialized_data: z.string().meta({ description: 'Serialized Data' }),
    serialized_data: z.string().meta({ description: 'Data' }),
    status: z.int().meta({ description: 'Operation status' }),
    topic_name: z.string().meta({ description: 'Queue Topic' }),
  })
  .meta({ description: '' })

export type AsynchronousOperationsDataDetailedOperationStatusInterface = z.infer<
  typeof AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema
>

export const AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema = z
  .object({
    bulk_id: z.string().meta({ description: 'Bulk uuid' }),
    description: z.string().meta({ description: 'Bulk description' }),
    extension_attributes:
      AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema.exactOptional(),
    operation_count: z
      .int()
      .meta({ description: 'Total number of operations scheduled in scope of this bulk' }),
    operations_list: z
      .array(AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema)
      .meta({ description: 'Operations list.' }),
    start_time: z.string().meta({ description: 'Bulk scheduled time' }),
    user_id: z.int().meta({ description: 'User id' }),
  })
  .meta({
    description:
      'Interface BulkStatusInterface Bulk summary data with list of operations items full data.',
  })

export type AsynchronousOperationsDataDetailedBulkOperationsStatusInterface = z.infer<
  typeof AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema
>

export const BundleDataBundleOptionExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\BundleOptionInterface',
  })

export type BundleDataBundleOptionExtensionInterface = z.infer<
  typeof BundleDataBundleOptionExtensionInterfaceSchema
>

export const BundleDataBundleOptionInterfaceSchema = z
  .object({
    extension_attributes: BundleDataBundleOptionExtensionInterfaceSchema.exactOptional(),
    option_id: z.int().meta({ description: 'Bundle option id.' }),
    option_qty: z.int().meta({ description: 'Bundle option quantity.' }),
    option_selections: z.array(z.int()).meta({ description: 'Bundle option selection ids.' }),
  })
  .meta({ description: 'Interface BundleOptionInterface' })

export type BundleDataBundleOptionInterface = z.infer<typeof BundleDataBundleOptionInterfaceSchema>

export const BundleDataLinkExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\LinkInterface',
  })

export type BundleDataLinkExtensionInterface = z.infer<
  typeof BundleDataLinkExtensionInterfaceSchema
>

export const BundleDataLinkInterfaceSchema = z
  .object({
    can_change_quantity: z
      .int()
      .meta({ description: 'Whether quantity could be changed' })
      .exactOptional(),
    extension_attributes: BundleDataLinkExtensionInterfaceSchema.exactOptional(),
    id: z.string().meta({ description: 'The identifier' }).exactOptional(),
    is_default: z.boolean().meta({ description: 'Is default' }),
    option_id: z.int().meta({ description: 'Option id' }).exactOptional(),
    position: z.int().meta({ description: 'Position' }).exactOptional(),
    price: z.number().meta({ description: 'Price' }),
    price_type: z.int().meta({ description: 'Price type' }),
    qty: z.number().meta({ description: 'Qty' }).exactOptional(),
    sku: z.string().meta({ description: 'Linked product sku' }).exactOptional(),
  })
  .meta({ description: 'Interface LinkInterface' })

export type BundleDataLinkInterface = z.infer<typeof BundleDataLinkInterfaceSchema>

export const BundleDataOptionExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionInterface',
  })

export type BundleDataOptionExtensionInterface = z.infer<
  typeof BundleDataOptionExtensionInterfaceSchema
>

export const BundleDataOptionInterfaceSchema = z
  .object({
    extension_attributes: BundleDataOptionExtensionInterfaceSchema.exactOptional(),
    option_id: z.int().meta({ description: 'Option id' }).exactOptional(),
    position: z.int().meta({ description: 'Option position' }).exactOptional(),
    product_links: z
      .array(BundleDataLinkInterfaceSchema)
      .meta({ description: 'Product links' })
      .exactOptional(),
    required: z.boolean().meta({ description: 'Is required option' }).exactOptional(),
    sku: z.string().meta({ description: 'Product sku' }).exactOptional(),
    title: z.string().meta({ description: 'Option title' }).exactOptional(),
    type: z.string().meta({ description: 'Input type' }).exactOptional(),
  })
  .meta({ description: 'Interface OptionInterface' })

export type BundleDataOptionInterface = z.infer<typeof BundleDataOptionInterfaceSchema>

export const BundleDataOptionTypeExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionTypeInterface',
  })

export type BundleDataOptionTypeExtensionInterface = z.infer<
  typeof BundleDataOptionTypeExtensionInterfaceSchema
>

export const BundleDataOptionTypeInterfaceSchema = z
  .object({
    code: z.string().meta({ description: 'Type code' }),
    extension_attributes: BundleDataOptionTypeExtensionInterfaceSchema.exactOptional(),
    label: z.string().meta({ description: 'Type label' }),
  })
  .meta({ description: 'Interface OptionTypeInterface' })

export type BundleDataOptionTypeInterface = z.infer<typeof BundleDataOptionTypeInterfaceSchema>

export const CatalogDataBasePriceExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\BasePriceInterface',
  })

export type CatalogDataBasePriceExtensionInterface = z.infer<
  typeof CatalogDataBasePriceExtensionInterfaceSchema
>

export const CatalogDataBasePriceInterfaceSchema = z
  .object({
    extension_attributes: CatalogDataBasePriceExtensionInterfaceSchema.exactOptional(),
    price: z.number().meta({ description: 'Price.' }),
    sku: z.string().meta({ description: 'SKU.' }),
    store_id: z.int().meta({ description: 'Store id.' }),
  })
  .meta({ description: 'Price interface.' })

export type CatalogDataBasePriceInterface = z.infer<typeof CatalogDataBasePriceInterfaceSchema>

export const FrameworkAttributeInterfaceSchema = z
  .object({
    attribute_code: z.string().meta({ description: 'Attribute code' }),
    value: z.string().meta({ description: 'Attribute value' }),
  })
  .meta({ description: 'Interface for custom attribute value.' })

export type FrameworkAttributeInterface = z.infer<typeof FrameworkAttributeInterfaceSchema>

export const CatalogDataEavAttributeExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\EavAttributeInterface',
  })

export type CatalogDataEavAttributeExtensionInterface = z.infer<
  typeof CatalogDataEavAttributeExtensionInterfaceSchema
>

export const EavDataAttributeFrontendLabelInterfaceSchema = z
  .object({
    label: z.string().meta({ description: 'Option label' }).exactOptional(),
    store_id: z.int().meta({ description: 'Store id' }).exactOptional(),
  })
  .meta({ description: 'Interface AttributeFrontendLabelInterface' })

export type EavDataAttributeFrontendLabelInterface = z.infer<
  typeof EavDataAttributeFrontendLabelInterfaceSchema
>

export const EavDataAttributeOptionLabelInterfaceSchema = z
  .object({
    label: z.string().meta({ description: 'Option label' }).exactOptional(),
    store_id: z.int().meta({ description: 'Store id' }).exactOptional(),
  })
  .meta({ description: 'Interface AttributeOptionLabelInterface' })

export type EavDataAttributeOptionLabelInterface = z.infer<
  typeof EavDataAttributeOptionLabelInterfaceSchema
>

export const EavDataAttributeOptionInterfaceSchema = z
  .object({
    is_default: z.boolean().meta({ description: 'Default' }).exactOptional(),
    label: z.string().meta({ description: 'Option label' }),
    sort_order: z.int().meta({ description: 'Option order' }).exactOptional(),
    store_labels: z
      .array(EavDataAttributeOptionLabelInterfaceSchema)
      .meta({ description: 'Option label for store scopes' })
      .exactOptional(),
    value: z.string().meta({ description: 'Option value' }),
  })
  .meta({ description: 'Created from:' })

export type EavDataAttributeOptionInterface = z.infer<typeof EavDataAttributeOptionInterfaceSchema>

export const EavDataAttributeValidationRuleInterfaceSchema = z
  .object({
    key: z.string().meta({ description: 'Object key' }),
    value: z.string().meta({ description: 'Object value' }),
  })
  .meta({ description: 'Interface AttributeValidationRuleInterface' })

export type EavDataAttributeValidationRuleInterface = z.infer<
  typeof EavDataAttributeValidationRuleInterfaceSchema
>

export const CatalogDataCategoryAttributeInterfaceSchema = z
  .object({
    apply_to: z
      .array(z.string())
      .meta({ description: 'Apply to value for the element' })
      .exactOptional(),
    attribute_code: z.string().meta({ description: 'Code of the attribute.' }),
    attribute_id: z.int().meta({ description: 'Id of the attribute.' }).exactOptional(),
    backend_model: z.string().meta({ description: 'Backend model' }).exactOptional(),
    backend_type: z.string().meta({ description: 'Backend type.' }).exactOptional(),
    custom_attributes: z
      .array(FrameworkAttributeInterfaceSchema)
      .meta({ description: 'Custom attributes values.' })
      .exactOptional(),
    default_frontend_label: z
      .string()
      .meta({ description: 'Frontend label for default store' })
      .exactOptional(),
    default_value: z
      .string()
      .meta({ description: 'Default value for the element.' })
      .exactOptional(),
    entity_type_id: z.string().meta({ description: 'Entity type id' }),
    extension_attributes: CatalogDataEavAttributeExtensionInterfaceSchema.exactOptional(),
    frontend_class: z.string().meta({ description: 'Frontend class of attribute' }).exactOptional(),
    frontend_input: z.string().meta({ description: 'HTML for input element.' }),
    frontend_labels: z
      .array(EavDataAttributeFrontendLabelInterfaceSchema)
      .meta({ description: 'Frontend label for each store' }),
    is_comparable: z
      .string()
      .meta({ description: 'The attribute can be compared on the frontend' })
      .exactOptional(),
    is_filterable: z
      .boolean()
      .meta({ description: 'It used in layered navigation' })
      .exactOptional(),
    is_filterable_in_grid: z
      .boolean()
      .meta({ description: 'It is filterable in catalog product grid' })
      .exactOptional(),
    is_filterable_in_search: z
      .boolean()
      .meta({ description: 'It is used in search results layered navigation' })
      .exactOptional(),
    is_html_allowed_on_front: z
      .boolean()
      .meta({ description: 'The HTML tags are allowed on the frontend' })
      .exactOptional(),
    is_required: z.boolean().meta({ description: 'Attribute is required.' }),
    is_searchable: z
      .string()
      .meta({ description: 'The attribute can be used in Quick Search' })
      .exactOptional(),
    is_unique: z.string().meta({ description: 'This is a unique attribute' }).exactOptional(),
    is_used_for_promo_rules: z
      .string()
      .meta({ description: 'The attribute can be used for promo rules' })
      .exactOptional(),
    is_used_in_grid: z
      .boolean()
      .meta({ description: 'It is used in catalog product grid' })
      .exactOptional(),
    is_user_defined: z
      .boolean()
      .meta({ description: 'Current attribute has been defined by a user.' })
      .exactOptional(),
    is_visible: z
      .boolean()
      .meta({ description: 'Attribute is visible on frontend.' })
      .exactOptional(),
    is_visible_in_advanced_search: z
      .string()
      .meta({ description: 'The attribute can be used in Advanced Search' })
      .exactOptional(),
    is_visible_in_grid: z
      .boolean()
      .meta({ description: 'It is visible in catalog product grid' })
      .exactOptional(),
    is_visible_on_front: z
      .string()
      .meta({ description: 'The attribute is visible on the frontend' })
      .exactOptional(),
    is_wysiwyg_enabled: z.boolean().meta({ description: 'WYSIWYG flag' }).exactOptional(),
    note: z.string().meta({ description: 'The note attribute for the element.' }).exactOptional(),
    options: z
      .array(EavDataAttributeOptionInterfaceSchema)
      .meta({ description: 'Options of the attribute (key => value pairs for select)' })
      .exactOptional(),
    position: z.int().meta({ description: 'Position' }).exactOptional(),
    scope: z.string().meta({ description: 'Attribute scope' }).exactOptional(),
    source_model: z.string().meta({ description: 'Source model' }).exactOptional(),
    used_for_sort_by: z
      .boolean()
      .meta({ description: 'It is used for sorting in product listing' })
      .exactOptional(),
    used_in_product_listing: z
      .string()
      .meta({ description: 'The attribute can be used in product listing' })
      .exactOptional(),
    validation_rules: z
      .array(EavDataAttributeValidationRuleInterfaceSchema)
      .meta({ description: 'Validation rules.' })
      .exactOptional(),
  })
  .meta({ description: '' })

export type CatalogDataCategoryAttributeInterface = z.infer<
  typeof CatalogDataCategoryAttributeInterfaceSchema
>

export const FrameworkFilterSchema = z
  .object({
    condition_type: z.string().meta({ description: 'Condition type' }).exactOptional(),
    field: z.string().meta({ description: 'Field' }),
    value: z.string().meta({ description: 'Value' }),
  })
  .meta({ description: 'Filter which can be used by any methods from service layer.' })

export type FrameworkFilter = z.infer<typeof FrameworkFilterSchema>

export const FrameworkSearchFilterGroupSchema = z
  .object({
    filters: z
      .array(FrameworkFilterSchema)
      .meta({ description: 'A list of filters in this group' })
      .exactOptional(),
  })
  .meta({ description: 'Groups two or more filters together using a logical OR' })

export type FrameworkSearchFilterGroup = z.infer<typeof FrameworkSearchFilterGroupSchema>

export const FrameworkSortOrderSchema = z
  .object({
    direction: z.string().meta({ description: 'Sorting direction.' }),
    field: z.string().meta({ description: 'Sorting field.' }),
  })
  .meta({ description: 'Data object for sort order.' })

export type FrameworkSortOrder = z.infer<typeof FrameworkSortOrderSchema>

export const FrameworkSearchCriteriaInterfaceSchema = z
  .object({
    current_page: z.int().meta({ description: 'Current page.' }).exactOptional(),
    filter_groups: z
      .array(FrameworkSearchFilterGroupSchema)
      .meta({ description: 'A list of filter groups.' }),
    page_size: z.int().meta({ description: 'Page size.' }).exactOptional(),
    sort_orders: z
      .array(FrameworkSortOrderSchema)
      .meta({ description: 'Sort order.' })
      .exactOptional(),
  })
  .meta({ description: 'Search criteria interface.' })

export type FrameworkSearchCriteriaInterface = z.infer<
  typeof FrameworkSearchCriteriaInterfaceSchema
>

export const CatalogDataCategoryAttributeSearchResultsInterfaceSchema = z
  .object({
    items: z
      .array(CatalogDataCategoryAttributeInterfaceSchema)
      .meta({ description: 'Attributes list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: '' })

export type CatalogDataCategoryAttributeSearchResultsInterface = z.infer<
  typeof CatalogDataCategoryAttributeSearchResultsInterfaceSchema
>

export const CatalogDataCategoryExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryInterface',
  })

export type CatalogDataCategoryExtensionInterface = z.infer<
  typeof CatalogDataCategoryExtensionInterfaceSchema
>

export const CatalogDataCategoryInterfaceSchema = z
  .object({
    available_sort_by: z.array(z.string()).exactOptional(),
    children: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
    custom_attributes: z
      .array(FrameworkAttributeInterfaceSchema)
      .meta({ description: 'Custom attributes values.' })
      .exactOptional(),
    extension_attributes: CatalogDataCategoryExtensionInterfaceSchema.exactOptional(),
    id: z.int().exactOptional(),
    include_in_menu: z.boolean().exactOptional(),
    is_active: z.boolean().meta({ description: 'Whether category is active' }).exactOptional(),
    level: z.int().meta({ description: 'Category level' }).exactOptional(),
    name: z.string().meta({ description: 'Category name' }).exactOptional(),
    parent_id: z.int().meta({ description: 'Parent category ID' }).exactOptional(),
    path: z.string().exactOptional(),
    position: z.int().meta({ description: 'Category position' }).exactOptional(),
    updated_at: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type CatalogDataCategoryInterface = z.infer<typeof CatalogDataCategoryInterfaceSchema>

export const CatalogDataCategoryLinkExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryLinkInterface',
  })

export type CatalogDataCategoryLinkExtensionInterface = z.infer<
  typeof CatalogDataCategoryLinkExtensionInterfaceSchema
>

export const CatalogDataCategoryLinkInterfaceSchema = z
  .object({
    category_id: z.string().meta({ description: 'Category id' }),
    extension_attributes: CatalogDataCategoryLinkExtensionInterfaceSchema.exactOptional(),
    position: z.int().exactOptional(),
  })
  .meta({ description: '' })

export type CatalogDataCategoryLinkInterface = z.infer<
  typeof CatalogDataCategoryLinkInterfaceSchema
>

export const CatalogDataCategoryProductLinkExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryProductLinkInterface',
  })

export type CatalogDataCategoryProductLinkExtensionInterface = z.infer<
  typeof CatalogDataCategoryProductLinkExtensionInterfaceSchema
>

export const CatalogDataCategoryProductLinkInterfaceSchema = z
  .object({
    category_id: z.string().meta({ description: 'Category id' }),
    extension_attributes: CatalogDataCategoryProductLinkExtensionInterfaceSchema.exactOptional(),
    position: z.int().exactOptional(),
    sku: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type CatalogDataCategoryProductLinkInterface = z.infer<
  typeof CatalogDataCategoryProductLinkInterfaceSchema
>

export const CatalogDataCategorySearchResultsInterfaceSchema = z
  .object({
    items: z.array(CatalogDataCategoryInterfaceSchema).meta({ description: 'Categories' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: '' })

export type CatalogDataCategorySearchResultsInterface = z.infer<
  typeof CatalogDataCategorySearchResultsInterfaceSchema
>

type CatalogDataCategoryTreeInterfaceType = {
  children_data: CatalogDataCategoryTreeInterfaceType[]
  id?: number
  is_active: boolean
  level: number
  name: string
  parent_id: number
  position: number
  product_count: number
}

export const CatalogDataCategoryTreeInterfaceSchema: z.ZodType<CatalogDataCategoryTreeInterfaceType> =
  z
    .object({
      children_data: z.array(z.lazy(() => CatalogDataCategoryTreeInterfaceSchema)),
      id: z.int().exactOptional(),
      is_active: z.boolean().meta({ description: 'Whether category is active' }),
      level: z.int().meta({ description: 'Category level' }),
      name: z.string().meta({ description: 'Category name' }),
      parent_id: z.int().meta({ description: 'Parent category ID' }),
      position: z.int().meta({ description: 'Category position' }),
      product_count: z.int().meta({ description: 'Product count' }),
    })
    .meta({ description: '' })

export type CatalogDataCategoryTreeInterface = z.infer<
  typeof CatalogDataCategoryTreeInterfaceSchema
>

export const CatalogDataCostExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CostInterface',
  })

export type CatalogDataCostExtensionInterface = z.infer<
  typeof CatalogDataCostExtensionInterfaceSchema
>

export const CatalogDataCostInterfaceSchema = z
  .object({
    cost: z.number().meta({ description: 'Cost value.' }),
    extension_attributes: CatalogDataCostExtensionInterfaceSchema.exactOptional(),
    sku: z.string().meta({ description: 'SKU.' }),
    store_id: z.int().meta({ description: 'Store id.' }),
  })
  .meta({ description: 'Cost interface.' })

export type CatalogDataCostInterface = z.infer<typeof CatalogDataCostInterfaceSchema>

export const FrameworkDataImageContentInterfaceSchema = z
  .object({
    base64_encoded_data: z.string().meta({ description: 'Media data (base64 encoded content)' }),
    name: z.string().meta({ description: 'Image name' }),
    type: z.string().meta({ description: 'MIME type' }),
  })
  .meta({ description: 'Image Content data interface' })

export type FrameworkDataImageContentInterface = z.infer<
  typeof FrameworkDataImageContentInterfaceSchema
>

export const CatalogDataCustomOptionExtensionInterfaceSchema = z
  .object({ file_info: FrameworkDataImageContentInterfaceSchema.exactOptional() })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CustomOptionInterface',
  })

export type CatalogDataCustomOptionExtensionInterface = z.infer<
  typeof CatalogDataCustomOptionExtensionInterfaceSchema
>

export const CatalogDataCustomOptionInterfaceSchema = z
  .object({
    extension_attributes: CatalogDataCustomOptionExtensionInterfaceSchema.exactOptional(),
    option_id: z.string().meta({ description: 'Option id' }),
    option_value: z.string().meta({ description: 'Option value' }),
  })
  .meta({ description: 'Interface CustomOptionInterface' })

export type CatalogDataCustomOptionInterface = z.infer<
  typeof CatalogDataCustomOptionInterfaceSchema
>

export const CatalogDataPriceUpdateResultExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface',
  })

export type CatalogDataPriceUpdateResultExtensionInterface = z.infer<
  typeof CatalogDataPriceUpdateResultExtensionInterfaceSchema
>

export const CatalogDataPriceUpdateResultInterfaceSchema = z
  .object({
    extension_attributes: CatalogDataPriceUpdateResultExtensionInterfaceSchema.exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'Error message, that contains description of error occurred during price update.',
      }),
    parameters: z
      .array(z.string())
      .meta({ description: 'Parameters, that could be displayed in error message placeholders.' }),
  })
  .meta({
    description: 'Interface returned in case of incorrect price passed to efficient price API.',
  })

export type CatalogDataPriceUpdateResultInterface = z.infer<
  typeof CatalogDataPriceUpdateResultInterfaceSchema
>

export const CatalogDataProductAttributeInterfaceSchema = z
  .object({
    apply_to: z
      .array(z.string())
      .meta({ description: 'Apply to value for the element' })
      .exactOptional(),
    attribute_code: z.string().meta({ description: 'Code of the attribute.' }),
    attribute_id: z.int().meta({ description: 'Id of the attribute.' }).exactOptional(),
    backend_model: z.string().meta({ description: 'Backend model' }).exactOptional(),
    backend_type: z.string().meta({ description: 'Backend type.' }).exactOptional(),
    custom_attributes: z
      .array(FrameworkAttributeInterfaceSchema)
      .meta({ description: 'Custom attributes values.' })
      .exactOptional(),
    default_frontend_label: z
      .string()
      .meta({ description: 'Frontend label for default store' })
      .exactOptional(),
    default_value: z
      .string()
      .meta({ description: 'Default value for the element.' })
      .exactOptional(),
    entity_type_id: z.string().meta({ description: 'Entity type id' }),
    extension_attributes: CatalogDataEavAttributeExtensionInterfaceSchema.exactOptional(),
    frontend_class: z.string().meta({ description: 'Frontend class of attribute' }).exactOptional(),
    frontend_input: z.string().meta({ description: 'HTML for input element.' }),
    frontend_labels: z
      .array(EavDataAttributeFrontendLabelInterfaceSchema)
      .meta({ description: 'Frontend label for each store' }),
    is_comparable: z
      .string()
      .meta({ description: 'The attribute can be compared on the frontend' })
      .exactOptional(),
    is_filterable: z
      .boolean()
      .meta({ description: 'It used in layered navigation' })
      .exactOptional(),
    is_filterable_in_grid: z
      .boolean()
      .meta({ description: 'It is filterable in catalog product grid' })
      .exactOptional(),
    is_filterable_in_search: z
      .boolean()
      .meta({ description: 'It is used in search results layered navigation' })
      .exactOptional(),
    is_html_allowed_on_front: z
      .boolean()
      .meta({ description: 'The HTML tags are allowed on the frontend' })
      .exactOptional(),
    is_required: z.boolean().meta({ description: 'Attribute is required.' }),
    is_searchable: z
      .string()
      .meta({ description: 'The attribute can be used in Quick Search' })
      .exactOptional(),
    is_unique: z.string().meta({ description: 'This is a unique attribute' }).exactOptional(),
    is_used_for_promo_rules: z
      .string()
      .meta({ description: 'The attribute can be used for promo rules' })
      .exactOptional(),
    is_used_in_grid: z
      .boolean()
      .meta({ description: 'It is used in catalog product grid' })
      .exactOptional(),
    is_user_defined: z
      .boolean()
      .meta({ description: 'Current attribute has been defined by a user.' })
      .exactOptional(),
    is_visible: z
      .boolean()
      .meta({ description: 'Attribute is visible on frontend.' })
      .exactOptional(),
    is_visible_in_advanced_search: z
      .string()
      .meta({ description: 'The attribute can be used in Advanced Search' })
      .exactOptional(),
    is_visible_in_grid: z
      .boolean()
      .meta({ description: 'It is visible in catalog product grid' })
      .exactOptional(),
    is_visible_on_front: z
      .string()
      .meta({ description: 'The attribute is visible on the frontend' })
      .exactOptional(),
    is_wysiwyg_enabled: z.boolean().meta({ description: 'WYSIWYG flag' }).exactOptional(),
    note: z.string().meta({ description: 'The note attribute for the element.' }).exactOptional(),
    options: z
      .array(EavDataAttributeOptionInterfaceSchema)
      .meta({ description: 'Options of the attribute (key => value pairs for select)' })
      .exactOptional(),
    position: z.int().meta({ description: 'Position' }).exactOptional(),
    scope: z.string().meta({ description: 'Attribute scope' }).exactOptional(),
    source_model: z.string().meta({ description: 'Source model' }).exactOptional(),
    used_for_sort_by: z
      .boolean()
      .meta({ description: 'It is used for sorting in product listing' })
      .exactOptional(),
    used_in_product_listing: z
      .string()
      .meta({ description: 'The attribute can be used in product listing' })
      .exactOptional(),
    validation_rules: z
      .array(EavDataAttributeValidationRuleInterfaceSchema)
      .meta({ description: 'Validation rules.' })
      .exactOptional(),
  })
  .meta({ description: '' })

export type CatalogDataProductAttributeInterface = z.infer<
  typeof CatalogDataProductAttributeInterfaceSchema
>

export const FrameworkDataVideoContentInterfaceSchema = z
  .object({
    media_type: z.string().meta({ description: 'MIME type' }),
    video_description: z.string().meta({ description: 'Video Description' }),
    video_metadata: z.string().meta({ description: 'Metadata' }),
    video_provider: z.string().meta({ description: 'Provider' }),
    video_title: z.string().meta({ description: 'Title' }),
    video_url: z.string().meta({ description: 'Video URL' }),
  })
  .meta({ description: 'Video Content data interface' })

export type FrameworkDataVideoContentInterface = z.infer<
  typeof FrameworkDataVideoContentInterfaceSchema
>

export const CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema = z
  .object({ video_content: FrameworkDataVideoContentInterfaceSchema.exactOptional() })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeMediaGalleryEntryInterface',
  })

export type CatalogDataProductAttributeMediaGalleryEntryExtensionInterface = z.infer<
  typeof CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema
>

export const CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema = z
  .object({
    content: FrameworkDataImageContentInterfaceSchema.exactOptional(),
    disabled: z.boolean().meta({ description: 'If gallery entry is hidden from product page' }),
    extension_attributes:
      CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema.exactOptional(),
    file: z.string().meta({ description: 'File path' }).exactOptional(),
    id: z.int().meta({ description: 'Gallery entry ID' }).exactOptional(),
    label: z.string().meta({ description: 'Gallery entry alternative text' }),
    media_type: z.string().meta({ description: 'Media type' }),
    position: z.int().meta({ description: 'Gallery entry position (sort order)' }),
    types: z
      .array(z.string())
      .meta({ description: 'Gallery entry image types (thumbnail, image, small_image etc)' }),
  })
  .meta({ description: '' })

export type CatalogDataProductAttributeMediaGalleryEntryInterface = z.infer<
  typeof CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema
>

export const CatalogDataProductAttributeSearchResultsInterfaceSchema = z
  .object({
    items: z
      .array(CatalogDataProductAttributeInterfaceSchema)
      .meta({ description: 'Attributes list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: '' })

export type CatalogDataProductAttributeSearchResultsInterface = z.infer<
  typeof CatalogDataProductAttributeSearchResultsInterfaceSchema
>

export const CatalogDataProductAttributeTypeExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeTypeInterface',
  })

export type CatalogDataProductAttributeTypeExtensionInterface = z.infer<
  typeof CatalogDataProductAttributeTypeExtensionInterfaceSchema
>

export const CatalogDataProductAttributeTypeInterfaceSchema = z
  .object({
    extension_attributes: CatalogDataProductAttributeTypeExtensionInterfaceSchema.exactOptional(),
    label: z.string().meta({ description: 'Type label' }),
    value: z.string().meta({ description: 'Value' }),
  })
  .meta({ description: '' })

export type CatalogDataProductAttributeTypeInterface = z.infer<
  typeof CatalogDataProductAttributeTypeInterfaceSchema
>

export const CatalogDataProductCustomOptionExtensionInterfaceSchema = z
  .object({ vertex_flex_field: z.string().exactOptional() })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionInterface',
  })

export type CatalogDataProductCustomOptionExtensionInterface = z.infer<
  typeof CatalogDataProductCustomOptionExtensionInterfaceSchema
>

export const CatalogDataProductCustomOptionValuesInterfaceSchema = z
  .object({
    option_type_id: z.int().meta({ description: 'Option type id' }).exactOptional(),
    price: z.number().meta({ description: 'Price' }),
    price_type: z.string().meta({ description: 'Price type' }),
    sku: z.string().meta({ description: 'Sku' }).exactOptional(),
    sort_order: z.int().meta({ description: 'Sort order' }),
    title: z.string().meta({ description: 'Option title' }),
  })
  .meta({ description: '' })

export type CatalogDataProductCustomOptionValuesInterface = z.infer<
  typeof CatalogDataProductCustomOptionValuesInterfaceSchema
>

export const CatalogDataProductCustomOptionInterfaceSchema = z
  .object({
    extension_attributes: CatalogDataProductCustomOptionExtensionInterfaceSchema.exactOptional(),
    file_extension: z.string().exactOptional(),
    image_size_x: z.int().exactOptional(),
    image_size_y: z.int().exactOptional(),
    is_require: z.boolean().meta({ description: 'Is require' }),
    max_characters: z.int().exactOptional(),
    option_id: z.int().meta({ description: 'Option id' }).exactOptional(),
    price: z.number().meta({ description: 'Price' }).exactOptional(),
    price_type: z.string().meta({ description: 'Price type' }).exactOptional(),
    product_sku: z.string().meta({ description: 'Product SKU' }),
    sku: z.string().meta({ description: 'Sku' }).exactOptional(),
    sort_order: z.int().meta({ description: 'Sort order' }),
    title: z.string().meta({ description: 'Option title' }),
    type: z.string().meta({ description: 'Option type' }),
    values: z.array(CatalogDataProductCustomOptionValuesInterfaceSchema).exactOptional(),
  })
  .meta({ description: '' })

export type CatalogDataProductCustomOptionInterface = z.infer<
  typeof CatalogDataProductCustomOptionInterfaceSchema
>

export const CatalogDataProductCustomOptionTypeExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionTypeInterface',
  })

export type CatalogDataProductCustomOptionTypeExtensionInterface = z.infer<
  typeof CatalogDataProductCustomOptionTypeExtensionInterfaceSchema
>

export const CatalogDataProductCustomOptionTypeInterfaceSchema = z
  .object({
    code: z.string().meta({ description: 'Option type code' }),
    extension_attributes:
      CatalogDataProductCustomOptionTypeExtensionInterfaceSchema.exactOptional(),
    group: z.string().meta({ description: 'Option type group' }),
    label: z.string().meta({ description: 'Option type label' }),
  })
  .meta({ description: '' })

export type CatalogDataProductCustomOptionTypeInterface = z.infer<
  typeof CatalogDataProductCustomOptionTypeInterfaceSchema
>

export const ConfigurableProductDataOptionExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionInterface',
  })

export type ConfigurableProductDataOptionExtensionInterface = z.infer<
  typeof ConfigurableProductDataOptionExtensionInterfaceSchema
>

export const ConfigurableProductDataOptionValueExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionValueInterface',
  })

export type ConfigurableProductDataOptionValueExtensionInterface = z.infer<
  typeof ConfigurableProductDataOptionValueExtensionInterfaceSchema
>

export const ConfigurableProductDataOptionValueInterfaceSchema = z
  .object({
    extension_attributes:
      ConfigurableProductDataOptionValueExtensionInterfaceSchema.exactOptional(),
    value_index: z.int(),
  })
  .meta({ description: 'Interface OptionValueInterface' })

export type ConfigurableProductDataOptionValueInterface = z.infer<
  typeof ConfigurableProductDataOptionValueInterfaceSchema
>

export const ConfigurableProductDataOptionInterfaceSchema = z
  .object({
    attribute_id: z.string().exactOptional(),
    extension_attributes: ConfigurableProductDataOptionExtensionInterfaceSchema.exactOptional(),
    id: z.int().exactOptional(),
    is_use_default: z.boolean().exactOptional(),
    label: z.string().exactOptional(),
    position: z.int().exactOptional(),
    product_id: z.int().exactOptional(),
    values: z.array(ConfigurableProductDataOptionValueInterfaceSchema).exactOptional(),
  })
  .meta({ description: 'Interface OptionInterface' })

export type ConfigurableProductDataOptionInterface = z.infer<
  typeof ConfigurableProductDataOptionInterfaceSchema
>

export const DownloadableDataLinkExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\LinkInterface',
  })

export type DownloadableDataLinkExtensionInterface = z.infer<
  typeof DownloadableDataLinkExtensionInterfaceSchema
>

export const DownloadableDataFileContentExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\File\\ContentInterface',
  })

export type DownloadableDataFileContentExtensionInterface = z.infer<
  typeof DownloadableDataFileContentExtensionInterfaceSchema
>

export const DownloadableDataFileContentInterfaceSchema = z
  .object({
    extension_attributes: DownloadableDataFileContentExtensionInterfaceSchema.exactOptional(),
    file_data: z.string().meta({ description: 'Data (base64 encoded content)' }),
    name: z.string().meta({ description: 'File name' }),
  })
  .meta({ description: '' })

export type DownloadableDataFileContentInterface = z.infer<
  typeof DownloadableDataFileContentInterfaceSchema
>

export const DownloadableDataLinkInterfaceSchema = z
  .object({
    extension_attributes: DownloadableDataLinkExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'Sample(or link) id' }).exactOptional(),
    is_shareable: z.int().meta({ description: 'Shareable status' }),
    link_file: z.string().meta({ description: 'relative file path' }).exactOptional(),
    link_file_content: DownloadableDataFileContentInterfaceSchema.exactOptional(),
    link_type: z.string(),
    link_url: z
      .string()
      .meta({ description: "Link url or null when type is 'file'" })
      .exactOptional(),
    number_of_downloads: z.int().meta({ description: 'Of downloads per user' }).exactOptional(),
    price: z.number().meta({ description: 'Price' }),
    sample_file: z.string().meta({ description: 'relative file path' }).exactOptional(),
    sample_file_content: DownloadableDataFileContentInterfaceSchema.exactOptional(),
    sample_type: z.string(),
    sample_url: z.string().meta({ description: 'file URL' }).exactOptional(),
    sort_order: z.int(),
    title: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type DownloadableDataLinkInterface = z.infer<typeof DownloadableDataLinkInterfaceSchema>

export const DownloadableDataSampleExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\SampleInterface',
  })

export type DownloadableDataSampleExtensionInterface = z.infer<
  typeof DownloadableDataSampleExtensionInterfaceSchema
>

export const DownloadableDataSampleInterfaceSchema = z
  .object({
    extension_attributes: DownloadableDataSampleExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'Sample(or link) id' }).exactOptional(),
    sample_file: z.string().meta({ description: 'relative file path' }).exactOptional(),
    sample_file_content: DownloadableDataFileContentInterfaceSchema.exactOptional(),
    sample_type: z.string(),
    sample_url: z.string().meta({ description: 'file URL' }).exactOptional(),
    sort_order: z.int().meta({ description: 'Order index for sample' }),
    title: z.string().meta({ description: 'Title' }),
  })
  .meta({ description: '' })

export type DownloadableDataSampleInterface = z.infer<typeof DownloadableDataSampleInterfaceSchema>

export const GiftCardDataGiftcardAmountExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftcardAmountInterface',
  })

export type GiftCardDataGiftcardAmountExtensionInterface = z.infer<
  typeof GiftCardDataGiftcardAmountExtensionInterfaceSchema
>

export const GiftCardDataGiftcardAmountInterfaceSchema = z
  .object({
    attribute_id: z.int(),
    extension_attributes: GiftCardDataGiftcardAmountExtensionInterfaceSchema.exactOptional(),
    value: z.number(),
    website_id: z.int(),
    website_value: z.number(),
  })
  .meta({
    description:
      'Interface GiftcardAmountInterface: this interface is used to serialize and deserialize EAV attribute giftcard_amounts',
  })

export type GiftCardDataGiftcardAmountInterface = z.infer<
  typeof GiftCardDataGiftcardAmountInterfaceSchema
>

export const CatalogInventoryDataStockItemExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockItemInterface',
  })

export type CatalogInventoryDataStockItemExtensionInterface = z.infer<
  typeof CatalogInventoryDataStockItemExtensionInterfaceSchema
>

export const CatalogInventoryDataStockItemInterfaceSchema = z
  .object({
    backorders: z.int().meta({ description: 'Backorders status' }),
    enable_qty_increments: z
      .boolean()
      .meta({ description: 'Whether Quantity Increments is enabled' }),
    extension_attributes: CatalogInventoryDataStockItemExtensionInterfaceSchema.exactOptional(),
    is_decimal_divided: z.boolean(),
    is_in_stock: z.boolean().meta({ description: 'Stock Availability' }),
    is_qty_decimal: z.boolean(),
    item_id: z.int().exactOptional(),
    low_stock_date: z.string(),
    manage_stock: z.boolean().meta({ description: 'Can Manage Stock' }),
    max_sale_qty: z
      .number()
      .meta({ description: 'Maximum Qty Allowed in Shopping Cart data wrapper' }),
    min_qty: z
      .number()
      .meta({ description: 'Minimal quantity available for item status in stock' }),
    min_sale_qty: z
      .number()
      .meta({
        description: 'Minimum Qty Allowed in Shopping Cart or NULL when there is no limitation',
      }),
    notify_stock_qty: z.number().meta({ description: 'Notify for Quantity Below data wrapper' }),
    product_id: z.int().exactOptional(),
    qty: z.number(),
    qty_increments: z.number().meta({ description: 'Quantity Increments data wrapper' }),
    show_default_notification_message: z.boolean(),
    stock_id: z.int().meta({ description: 'Stock identifier' }).exactOptional(),
    stock_status_changed_auto: z.int(),
    use_config_backorders: z.boolean(),
    use_config_enable_qty_inc: z.boolean(),
    use_config_manage_stock: z.boolean(),
    use_config_max_sale_qty: z.boolean(),
    use_config_min_qty: z.boolean(),
    use_config_min_sale_qty: z.int(),
    use_config_notify_stock_qty: z.boolean(),
    use_config_qty_increments: z.boolean(),
  })
  .meta({ description: 'Interface StockItem' })

export type CatalogInventoryDataStockItemInterface = z.infer<
  typeof CatalogInventoryDataStockItemInterfaceSchema
>

export const CatalogDataProductExtensionInterfaceSchema = z
  .object({
    bundle_product_options: z.array(BundleDataOptionInterfaceSchema).exactOptional(),
    category_links: z.array(CatalogDataCategoryLinkInterfaceSchema).exactOptional(),
    configurable_product_links: z.array(z.int()).exactOptional(),
    configurable_product_options: z
      .array(ConfigurableProductDataOptionInterfaceSchema)
      .exactOptional(),
    downloadable_product_links: z.array(DownloadableDataLinkInterfaceSchema).exactOptional(),
    downloadable_product_samples: z.array(DownloadableDataSampleInterfaceSchema).exactOptional(),
    giftcard_amounts: z.array(GiftCardDataGiftcardAmountInterfaceSchema).exactOptional(),
    stock_item: CatalogInventoryDataStockItemInterfaceSchema.exactOptional(),
    website_ids: z.array(z.int()).exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductInterface',
  })

export type CatalogDataProductExtensionInterface = z.infer<
  typeof CatalogDataProductExtensionInterfaceSchema
>

export const CatalogDataProductLinkExtensionInterfaceSchema = z
  .object({ qty: z.number().exactOptional() })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkInterface',
  })

export type CatalogDataProductLinkExtensionInterface = z.infer<
  typeof CatalogDataProductLinkExtensionInterfaceSchema
>

export const CatalogDataProductLinkInterfaceSchema = z
  .object({
    extension_attributes: CatalogDataProductLinkExtensionInterfaceSchema.exactOptional(),
    link_type: z.string().meta({ description: 'Link type' }),
    linked_product_sku: z.string().meta({ description: 'Linked product sku' }),
    linked_product_type: z
      .string()
      .meta({ description: 'Linked product type (simple, virtual, etc)' }),
    position: z.int().meta({ description: 'Linked item position' }),
    sku: z.string().meta({ description: 'SKU' }),
  })
  .meta({ description: '' })

export type CatalogDataProductLinkInterface = z.infer<typeof CatalogDataProductLinkInterfaceSchema>

export const CatalogDataProductTierPriceExtensionInterfaceSchema = z
  .object({ percentage_value: z.number().exactOptional(), website_id: z.int().exactOptional() })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTierPriceInterface',
  })

export type CatalogDataProductTierPriceExtensionInterface = z.infer<
  typeof CatalogDataProductTierPriceExtensionInterfaceSchema
>

export const CatalogDataProductTierPriceInterfaceSchema = z
  .object({
    customer_group_id: z.int().meta({ description: 'Customer group id' }),
    extension_attributes: CatalogDataProductTierPriceExtensionInterfaceSchema.exactOptional(),
    qty: z.number().meta({ description: 'Tier qty' }),
    value: z.number().meta({ description: 'Price value' }),
  })
  .meta({ description: '' })

export type CatalogDataProductTierPriceInterface = z.infer<
  typeof CatalogDataProductTierPriceInterfaceSchema
>

export const CatalogDataProductInterfaceSchema = z
  .object({
    attribute_set_id: z.int().meta({ description: 'Attribute set id' }).exactOptional(),
    created_at: z.string().meta({ description: 'Created date' }).exactOptional(),
    custom_attributes: z
      .array(FrameworkAttributeInterfaceSchema)
      .meta({ description: 'Custom attributes values.' })
      .exactOptional(),
    extension_attributes: CatalogDataProductExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'Id' }).exactOptional(),
    media_gallery_entries: z
      .array(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema)
      .meta({ description: 'Media gallery entries' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name' }).exactOptional(),
    options: z
      .array(CatalogDataProductCustomOptionInterfaceSchema)
      .meta({ description: 'List of product options' })
      .exactOptional(),
    price: z.number().meta({ description: 'Price' }).exactOptional(),
    product_links: z
      .array(CatalogDataProductLinkInterfaceSchema)
      .meta({ description: 'Product links info' })
      .exactOptional(),
    sku: z.string().meta({ description: 'Sku' }),
    status: z.int().meta({ description: 'Status' }).exactOptional(),
    tier_prices: z
      .array(CatalogDataProductTierPriceInterfaceSchema)
      .meta({ description: 'List of product tier prices' })
      .exactOptional(),
    type_id: z.string().meta({ description: 'Type id' }).exactOptional(),
    updated_at: z.string().meta({ description: 'Updated date' }).exactOptional(),
    visibility: z.int().meta({ description: 'Visibility' }).exactOptional(),
    weight: z.number().meta({ description: 'Weight' }).exactOptional(),
  })
  .meta({ description: '' })

export type CatalogDataProductInterface = z.infer<typeof CatalogDataProductInterfaceSchema>

export const CatalogDataProductLinkAttributeExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkAttributeInterface',
  })

export type CatalogDataProductLinkAttributeExtensionInterface = z.infer<
  typeof CatalogDataProductLinkAttributeExtensionInterfaceSchema
>

export const CatalogDataProductLinkAttributeInterfaceSchema = z
  .object({
    code: z.string().meta({ description: 'Attribute code' }),
    extension_attributes: CatalogDataProductLinkAttributeExtensionInterfaceSchema.exactOptional(),
    type: z.string().meta({ description: 'Attribute type' }),
  })
  .meta({ description: '' })

export type CatalogDataProductLinkAttributeInterface = z.infer<
  typeof CatalogDataProductLinkAttributeInterfaceSchema
>

export const CatalogDataProductLinkTypeExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkTypeInterface',
  })

export type CatalogDataProductLinkTypeExtensionInterface = z.infer<
  typeof CatalogDataProductLinkTypeExtensionInterfaceSchema
>

export const CatalogDataProductLinkTypeInterfaceSchema = z
  .object({
    code: z.int().meta({ description: 'Link type code' }),
    extension_attributes: CatalogDataProductLinkTypeExtensionInterfaceSchema.exactOptional(),
    name: z.string().meta({ description: 'Link type name' }),
  })
  .meta({ description: '' })

export type CatalogDataProductLinkTypeInterface = z.infer<
  typeof CatalogDataProductLinkTypeInterfaceSchema
>

export const ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\ConfigurableItemOptionValueInterface',
  })

export type ConfigurableProductDataConfigurableItemOptionValueExtensionInterface = z.infer<
  typeof ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema
>

export const ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema = z
  .object({
    extension_attributes:
      ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema.exactOptional(),
    option_id: z.string().meta({ description: 'Option SKU' }),
    option_value: z.int().meta({ description: 'Item id' }).exactOptional(),
  })
  .meta({ description: 'Interface ConfigurableItemOptionValueInterface' })

export type ConfigurableProductDataConfigurableItemOptionValueInterface = z.infer<
  typeof ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema
>

export const DownloadableDataDownloadableOptionInterfaceSchema = z
  .object({
    downloadable_links: z.array(z.int()).meta({ description: 'The list of downloadable links' }),
  })
  .meta({ description: 'Downloadable Option' })

export type DownloadableDataDownloadableOptionInterface = z.infer<
  typeof DownloadableDataDownloadableOptionInterfaceSchema
>

export const GiftCardDataGiftCardOptionExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftCardOptionInterface',
  })

export type GiftCardDataGiftCardOptionExtensionInterface = z.infer<
  typeof GiftCardDataGiftCardOptionExtensionInterfaceSchema
>

export const GiftCardDataGiftCardOptionInterfaceSchema = z
  .object({
    custom_giftcard_amount: z
      .number()
      .meta({ description: 'Gift card open amount value.' })
      .exactOptional(),
    extension_attributes: GiftCardDataGiftCardOptionExtensionInterfaceSchema.exactOptional(),
    giftcard_amount: z.string().meta({ description: 'Gift card amount.' }),
    giftcard_message: z.string().meta({ description: 'Giftcard message.' }).exactOptional(),
    giftcard_recipient_email: z.string().meta({ description: 'Gift card recipient email.' }),
    giftcard_recipient_name: z.string().meta({ description: 'Gift card recipient name.' }),
    giftcard_sender_email: z.string().meta({ description: 'Gift card sender email.' }),
    giftcard_sender_name: z.string().meta({ description: 'Gift card sender name.' }),
  })
  .meta({ description: 'Interface GiftCardOptionInterface' })

export type GiftCardDataGiftCardOptionInterface = z.infer<
  typeof GiftCardDataGiftCardOptionInterfaceSchema
>

export const CatalogDataProductOptionExtensionInterfaceSchema = z
  .object({
    bundle_options: z.array(BundleDataBundleOptionInterfaceSchema).exactOptional(),
    configurable_item_options: z
      .array(ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema)
      .exactOptional(),
    custom_options: z.array(CatalogDataCustomOptionInterfaceSchema).exactOptional(),
    downloadable_option: DownloadableDataDownloadableOptionInterfaceSchema.exactOptional(),
    giftcard_item_option: GiftCardDataGiftCardOptionInterfaceSchema.exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductOptionInterface',
  })

export type CatalogDataProductOptionExtensionInterface = z.infer<
  typeof CatalogDataProductOptionExtensionInterfaceSchema
>

export const CatalogDataProductOptionInterfaceSchema = z
  .object({
    extension_attributes: CatalogDataProductOptionExtensionInterfaceSchema.exactOptional(),
  })
  .meta({ description: 'Product option interface' })

export type CatalogDataProductOptionInterface = z.infer<
  typeof CatalogDataProductOptionInterfaceSchema
>

export const CatalogDataProductRenderButtonExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ButtonInterface',
  })

export type CatalogDataProductRenderButtonExtensionInterface = z.infer<
  typeof CatalogDataProductRenderButtonExtensionInterfaceSchema
>

export const CatalogDataProductRenderButtonInterfaceSchema = z
  .object({
    extension_attributes: CatalogDataProductRenderButtonExtensionInterfaceSchema.exactOptional(),
    post_data: z.string().meta({ description: 'Post data' }),
    required_options: z
      .boolean()
      .meta({ description: 'Flag whether a product has options or not' }),
    url: z.string().meta({ description: 'Url, needed to add product to cart' }),
  })
  .meta({
    description:
      'Button interface. This interface represents all manner of product buttons: add to cart, add to compare, etc... The buttons describes by this interface should have interaction with backend',
  })

export type CatalogDataProductRenderButtonInterface = z.infer<
  typeof CatalogDataProductRenderButtonInterfaceSchema
>

export const CatalogDataProductRenderExtensionInterfaceSchema = z
  .object({
    review_html: z.string().exactOptional(),
    wishlist_button: CatalogDataProductRenderButtonInterfaceSchema.exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRenderInterface',
  })

export type CatalogDataProductRenderExtensionInterface = z.infer<
  typeof CatalogDataProductRenderExtensionInterfaceSchema
>

export const CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\FormattedPriceInfoInterface',
  })

export type CatalogDataProductRenderFormattedPriceInfoExtensionInterface = z.infer<
  typeof CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema
>

export const CatalogDataProductRenderFormattedPriceInfoInterfaceSchema = z
  .object({
    extension_attributes:
      CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema.exactOptional(),
    final_price: z.string().meta({ description: 'Html with final price' }),
    max_price: z.string().meta({ description: 'Max price of a product' }),
    max_regular_price: z.string().meta({ description: 'Max regular price' }),
    minimal_price: z
      .string()
      .meta({ description: 'The minimal price of the product or variation' }),
    minimal_regular_price: z.string().meta({ description: 'Minimal regular price' }),
    regular_price: z
      .string()
      .meta({
        description:
          'Price - is price of product without discounts and special price with taxes and fixed product tax',
      }),
    special_price: z.string().meta({ description: 'Special price' }),
  })
  .meta({
    description:
      'Formatted Price interface. Aggregate formatted html with price representations. E.g.: <span class="price">$9.00</span> Consider currency, rounding and html',
  })

export type CatalogDataProductRenderFormattedPriceInfoInterface = z.infer<
  typeof CatalogDataProductRenderFormattedPriceInfoInterfaceSchema
>

export const CatalogDataProductRenderImageExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ImageInterface',
  })

export type CatalogDataProductRenderImageExtensionInterface = z.infer<
  typeof CatalogDataProductRenderImageExtensionInterfaceSchema
>

export const CatalogDataProductRenderImageInterfaceSchema = z
  .object({
    code: z.string().meta({ description: 'Image code' }),
    extension_attributes: CatalogDataProductRenderImageExtensionInterfaceSchema.exactOptional(),
    height: z.number().meta({ description: 'Image height' }),
    label: z.string().meta({ description: 'Image label' }),
    resized_height: z.number().meta({ description: 'Resize height' }),
    resized_width: z.number().meta({ description: 'Resize width' }),
    url: z.string().meta({ description: 'Image url' }),
    width: z.number().meta({ description: 'Image width in px' }),
  })
  .meta({
    description:
      'Product Render image interface. Represents physical characteristics of image, that can be used in product listing or product view',
  })

export type CatalogDataProductRenderImageInterface = z.infer<
  typeof CatalogDataProductRenderImageInterfaceSchema
>

export const MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Msrp\\Api\\Data\\ProductRender\\MsrpPriceInfoInterface',
  })

export type MsrpDataProductRenderMsrpPriceInfoExtensionInterface = z.infer<
  typeof MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema
>

export const MsrpDataProductRenderMsrpPriceInfoInterfaceSchema = z
  .object({
    explanation_message: z.string(),
    extension_attributes:
      MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema.exactOptional(),
    is_applicable: z.string(),
    is_shown_price_on_gesture: z.string(),
    msrp_message: z.string(),
    msrp_price: z.string(),
  })
  .meta({ description: 'Price interface.' })

export type MsrpDataProductRenderMsrpPriceInfoInterface = z.infer<
  typeof MsrpDataProductRenderMsrpPriceInfoInterfaceSchema
>

export const WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Weee\\Api\\Data\\ProductRender\\WeeeAdjustmentAttributeInterface',
  })

export type WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterface = z.infer<
  typeof WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema
>

export const WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema = z
  .object({
    amount: z.string().meta({ description: 'Weee attribute amount' }),
    amount_excl_tax: z.string().meta({ description: 'Product amount exclude tax' }),
    attribute_code: z.string().meta({ description: 'Weee attribute code' }),
    extension_attributes: WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema,
    tax_amount: z
      .string()
      .meta({ description: 'Tax which is calculated to fixed product tax attribute' }),
    tax_amount_incl_tax: z.string().meta({ description: 'Tax amount of weee attribute' }),
  })
  .meta({ description: 'List of all weee attributes, their amounts, etc.., that product has' })

export type WeeeDataProductRenderWeeeAdjustmentAttributeInterface = z.infer<
  typeof WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema
>

type CatalogDataProductRenderPriceInfoInterfaceType = {
  extension_attributes?: z.infer<typeof CatalogDataProductRenderPriceInfoExtensionInterfaceSchema>
  final_price: number
  formatted_prices: z.infer<typeof CatalogDataProductRenderFormattedPriceInfoInterfaceSchema>
  max_price: number
  max_regular_price: number
  minimal_price: number
  minimal_regular_price: number
  regular_price: number
  special_price: number
}

export const CatalogDataProductRenderPriceInfoInterfaceSchema: z.ZodType<CatalogDataProductRenderPriceInfoInterfaceType> =
  z
    .object({
      extension_attributes: z
        .lazy(() => CatalogDataProductRenderPriceInfoExtensionInterfaceSchema)
        .exactOptional(),
      final_price: z.number().meta({ description: 'Final price' }),
      formatted_prices: CatalogDataProductRenderFormattedPriceInfoInterfaceSchema,
      max_price: z.number().meta({ description: 'Max price of a product' }),
      max_regular_price: z.number().meta({ description: 'Max regular price' }),
      minimal_price: z.number(),
      minimal_regular_price: z.number().meta({ description: 'Minimal regular price' }),
      regular_price: z.number().meta({ description: 'Regular price' }),
      special_price: z.number().meta({ description: 'Special price' }),
    })
    .meta({ description: 'Price interface.' })

export type CatalogDataProductRenderPriceInfoInterface = z.infer<
  typeof CatalogDataProductRenderPriceInfoInterfaceSchema
>

type CatalogDataProductRenderPriceInfoExtensionInterfaceType = {
  msrp?: z.infer<typeof MsrpDataProductRenderMsrpPriceInfoInterfaceSchema>
  tax_adjustments?: z.infer<typeof CatalogDataProductRenderPriceInfoInterfaceSchema>
  weee_adjustment?: string
  weee_attributes?: z.infer<typeof WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema>[]
}

export const CatalogDataProductRenderPriceInfoExtensionInterfaceSchema: z.ZodType<CatalogDataProductRenderPriceInfoExtensionInterfaceType> =
  z
    .object({
      msrp: MsrpDataProductRenderMsrpPriceInfoInterfaceSchema.exactOptional(),
      tax_adjustments: z
        .lazy(() => CatalogDataProductRenderPriceInfoInterfaceSchema)
        .exactOptional(),
      weee_adjustment: z.string().exactOptional(),
      weee_attributes: z
        .array(WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema)
        .exactOptional(),
    })
    .meta({
      description:
        'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\PriceInfoInterface',
    })

export type CatalogDataProductRenderPriceInfoExtensionInterface = z.infer<
  typeof CatalogDataProductRenderPriceInfoExtensionInterfaceSchema
>

export const CatalogDataProductRenderInterfaceSchema = z
  .object({
    add_to_cart_button: CatalogDataProductRenderButtonInterfaceSchema,
    add_to_compare_button: CatalogDataProductRenderButtonInterfaceSchema,
    currency_code: z.string().meta({ description: 'Current or desired currency code to product' }),
    extension_attributes: CatalogDataProductRenderExtensionInterfaceSchema,
    id: z.int().meta({ description: 'Product identifier' }),
    images: z
      .array(CatalogDataProductRenderImageInterfaceSchema)
      .meta({ description: 'Enough information, that needed to render image on front' }),
    is_salable: z
      .string()
      .meta({ description: 'Information about product saleability (In Stock)' }),
    name: z.string().meta({ description: 'Product name' }),
    price_info: CatalogDataProductRenderPriceInfoInterfaceSchema,
    store_id: z
      .int()
      .meta({ description: 'Information about current store id or requested store id' }),
    type: z.string().meta({ description: 'Product type. Such as bundle, grouped, simple, etc...' }),
    url: z.string().meta({ description: 'Product url' }),
  })
  .meta({
    description:
      'Represents Data Object which holds enough information to render product This information is put into part as Add To Cart or Add to Compare Data or Price Data',
  })

export type CatalogDataProductRenderInterface = z.infer<
  typeof CatalogDataProductRenderInterfaceSchema
>

export const CatalogDataProductRenderSearchResultsInterfaceSchema = z
  .object({
    items: z
      .array(CatalogDataProductRenderInterfaceSchema)
      .meta({ description: 'List of products rendered information' }),
  })
  .meta({ description: 'Dto that holds render information about products' })

export type CatalogDataProductRenderSearchResultsInterface = z.infer<
  typeof CatalogDataProductRenderSearchResultsInterfaceSchema
>

export const CatalogDataProductSearchResultsInterfaceSchema = z
  .object({
    items: z.array(CatalogDataProductInterfaceSchema).meta({ description: 'Attributes list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: '' })

export type CatalogDataProductSearchResultsInterface = z.infer<
  typeof CatalogDataProductSearchResultsInterfaceSchema
>

export const CatalogDataProductTypeExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTypeInterface',
  })

export type CatalogDataProductTypeExtensionInterface = z.infer<
  typeof CatalogDataProductTypeExtensionInterfaceSchema
>

export const CatalogDataProductTypeInterfaceSchema = z
  .object({
    extension_attributes: CatalogDataProductTypeExtensionInterfaceSchema.exactOptional(),
    label: z.string().meta({ description: 'Product type label' }),
    name: z.string().meta({ description: 'Product type code' }),
  })
  .meta({ description: 'Product type details' })

export type CatalogDataProductTypeInterface = z.infer<typeof CatalogDataProductTypeInterfaceSchema>

export const CatalogDataProductWebsiteLinkInterfaceSchema = z
  .object({ sku: z.string(), website_id: z.int().meta({ description: 'Website ids' }) })
  .meta({ description: '' })

export type CatalogDataProductWebsiteLinkInterface = z.infer<
  typeof CatalogDataProductWebsiteLinkInterfaceSchema
>

export const CatalogDataSpecialPriceExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\SpecialPriceInterface',
  })

export type CatalogDataSpecialPriceExtensionInterface = z.infer<
  typeof CatalogDataSpecialPriceExtensionInterfaceSchema
>

export const CatalogDataSpecialPriceInterfaceSchema = z
  .object({
    extension_attributes: CatalogDataSpecialPriceExtensionInterfaceSchema.exactOptional(),
    price: z.number().meta({ description: 'Product special price value.' }),
    price_from: z
      .string()
      .meta({ description: 'Start date for special price in Y-m-d H:i:s format.' }),
    price_to: z.string().meta({ description: 'End date for special price in Y-m-d H:i:s format.' }),
    sku: z.string().meta({ description: 'SKU of product, that contains special price value.' }),
    store_id: z.int().meta({ description: 'ID of store, that contains special price value.' }),
  })
  .meta({
    description:
      'Product Special Price Interface is used to encapsulate data that can be processed by efficient price API.',
  })

export type CatalogDataSpecialPriceInterface = z.infer<
  typeof CatalogDataSpecialPriceInterfaceSchema
>

export const CatalogDataTierPriceExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\TierPriceInterface',
  })

export type CatalogDataTierPriceExtensionInterface = z.infer<
  typeof CatalogDataTierPriceExtensionInterfaceSchema
>

export const CatalogDataTierPriceInterfaceSchema = z
  .object({
    customer_group: z.string().meta({ description: 'Customer group.' }),
    extension_attributes: CatalogDataTierPriceExtensionInterfaceSchema.exactOptional(),
    price: z.number().meta({ description: 'Tier price.' }),
    price_type: z.string().meta({ description: 'Tier price type.' }),
    quantity: z.number().meta({ description: 'Quantity.' }),
    sku: z.string().meta({ description: 'SKU.' }),
    website_id: z.int().meta({ description: 'Website id.' }),
  })
  .meta({ description: 'Tier price interface.' })

export type CatalogDataTierPriceInterface = z.infer<typeof CatalogDataTierPriceInterfaceSchema>

type FrameworkCriteriaInterfaceType = {
  criteria_list: FrameworkCriteriaInterfaceType[]
  filters: string[]
  limit: string[]
  mapper_interface_name: string
  orders: string[]
}

export const FrameworkCriteriaInterfaceSchema: z.ZodType<FrameworkCriteriaInterfaceType> = z
  .object({
    criteria_list: z
      .array(z.lazy(() => FrameworkCriteriaInterfaceSchema))
      .meta({ description: 'Criteria objects added to current Composite Criteria' }),
    filters: z.array(z.string()).meta({ description: 'List of filters' }),
    limit: z.array(z.string()).meta({ description: 'Limit' }),
    mapper_interface_name: z.string().meta({ description: 'Associated Mapper Interface name' }),
    orders: z.array(z.string()).meta({ description: 'Ordering criteria' }),
  })
  .meta({ description: 'Interface CriteriaInterface' })

export type FrameworkCriteriaInterface = z.infer<typeof FrameworkCriteriaInterfaceSchema>

export const CatalogInventoryStockItemCriteriaInterfaceSchema = z
  .object({
    criteria_list: z
      .array(FrameworkCriteriaInterfaceSchema)
      .meta({ description: 'Criteria objects added to current Composite Criteria' }),
    filters: z.array(z.string()).meta({ description: 'List of filters' }),
    limit: z.array(z.string()).meta({ description: 'Limit' }),
    mapper_interface_name: z.string().meta({ description: 'Associated Mapper Interface name' }),
    orders: z.array(z.string()).meta({ description: 'Ordering criteria' }),
  })
  .meta({ description: 'Interface StockItemCriteriaInterface' })

export type CatalogInventoryStockItemCriteriaInterface = z.infer<
  typeof CatalogInventoryStockItemCriteriaInterfaceSchema
>

export const CatalogInventoryDataStockItemCollectionInterfaceSchema = z
  .object({
    items: z.array(CatalogInventoryDataStockItemInterfaceSchema).meta({ description: 'Items' }),
    search_criteria: CatalogInventoryStockItemCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface StockItemCollectionInterface' })

export type CatalogInventoryDataStockItemCollectionInterface = z.infer<
  typeof CatalogInventoryDataStockItemCollectionInterfaceSchema
>

export const CatalogInventoryDataStockStatusExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockStatusInterface',
  })

export type CatalogInventoryDataStockStatusExtensionInterface = z.infer<
  typeof CatalogInventoryDataStockStatusExtensionInterfaceSchema
>

export const CatalogInventoryDataStockStatusInterfaceSchema = z
  .object({
    extension_attributes: CatalogInventoryDataStockStatusExtensionInterfaceSchema.exactOptional(),
    product_id: z.int(),
    qty: z.int(),
    stock_id: z.int(),
    stock_item: CatalogInventoryDataStockItemInterfaceSchema,
    stock_status: z.int(),
  })
  .meta({ description: 'Interface StockStatusInterface' })

export type CatalogInventoryDataStockStatusInterface = z.infer<
  typeof CatalogInventoryDataStockStatusInterfaceSchema
>

export const CheckoutAgreementsDataAgreementExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\CheckoutAgreements\\Api\\Data\\AgreementInterface',
  })

export type CheckoutAgreementsDataAgreementExtensionInterface = z.infer<
  typeof CheckoutAgreementsDataAgreementExtensionInterfaceSchema
>

export const CheckoutAgreementsDataAgreementInterfaceSchema = z
  .object({
    agreement_id: z.int().meta({ description: 'Agreement ID.' }),
    checkbox_text: z.string().meta({ description: 'Agreement checkbox text.' }),
    content: z.string().meta({ description: 'Agreement content.' }),
    content_height: z
      .string()
      .meta({ description: 'Agreement content height. Otherwise, null.' })
      .exactOptional(),
    extension_attributes: CheckoutAgreementsDataAgreementExtensionInterfaceSchema.exactOptional(),
    is_active: z.boolean().meta({ description: 'Agreement status.' }),
    is_html: z.boolean().meta({ description: '* true - HTML. * false - plain text.' }),
    mode: z.int().meta({ description: 'The agreement applied mode.' }),
    name: z.string().meta({ description: 'Agreement name.' }),
  })
  .meta({ description: 'Interface AgreementInterface' })

export type CheckoutAgreementsDataAgreementInterface = z.infer<
  typeof CheckoutAgreementsDataAgreementInterfaceSchema
>

export const CheckoutDataPaymentDetailsExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\PaymentDetailsInterface',
  })

export type CheckoutDataPaymentDetailsExtensionInterface = z.infer<
  typeof CheckoutDataPaymentDetailsExtensionInterfaceSchema
>

export const QuoteDataPaymentMethodInterfaceSchema = z
  .object({
    code: z.string().meta({ description: 'Payment method code' }),
    title: z.string().meta({ description: 'Payment method title' }),
  })
  .meta({ description: 'Interface PaymentMethodInterface' })

export type QuoteDataPaymentMethodInterface = z.infer<typeof QuoteDataPaymentMethodInterfaceSchema>

export const NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema = z
  .object({
    base_cost_total: z.number().meta({ description: 'Total cost for quote in base currency.' }),
    base_original_price_incl_tax: z
      .number()
      .meta({ description: 'Original price with included tax for quote in base currency.' }),
    base_original_tax: z
      .number()
      .meta({ description: 'Original tax amount for quote in base currency.' }),
    base_original_total: z.number().meta({ description: 'Original quote total in base currency.' }),
    base_to_quote_rate: z.number().meta({ description: 'Base currency to quote currency rate.' }),
    cost_total: z.number().meta({ description: 'Total cost for quote.' }),
    created_at: z.string().meta({ description: 'The cart creation date and time.' }),
    customer_group: z.int().meta({ description: 'Customer group id.' }),
    items_count: z
      .int()
      .meta({ description: 'The number of different items or products in the cart.' }),
    negotiated_price_type: z.int().meta({ description: 'Negotiable quote type.' }),
    negotiated_price_value: z.number().meta({ description: 'Negotiable price value for quote.' }),
    original_price_incl_tax: z
      .number()
      .meta({ description: 'Original price with included tax for quote.' }),
    original_tax: z.number().meta({ description: 'Original tax amount for quote.' }),
    original_total: z.number().meta({ description: 'Original quote total.' }),
    quote_status: z.string().meta({ description: 'Negotiable quote status.' }),
    updated_at: z.string().meta({ description: 'The cart last update date and time.' }),
  })
  .meta({ description: 'Extension attribute for quote totals model.' })

export type NegotiableQuoteDataNegotiableQuoteTotalsInterface = z.infer<
  typeof NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema
>

export const QuoteDataTotalsExtensionInterfaceSchema = z
  .object({
    base_customer_balance_amount: z.number().exactOptional(),
    base_reward_currency_amount: z.number().exactOptional(),
    coupon_label: z.string().exactOptional(),
    customer_balance_amount: z.number().exactOptional(),
    negotiable_quote_totals:
      NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema.exactOptional(),
    reward_currency_amount: z.number().exactOptional(),
    reward_points_balance: z.number().exactOptional(),
  })
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsInterface',
  })

export type QuoteDataTotalsExtensionInterface = z.infer<
  typeof QuoteDataTotalsExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemTotalsInterface',
  })

export type NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterface = z.infer<
  typeof NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema = z
  .object({
    base_cart_price: z
      .number()
      .meta({ description: 'Cart price for quote item in base currency.' }),
    base_cart_price_incl_tax: z
      .number()
      .meta({ description: 'Cart price with included tax for quote item in base currency.' }),
    base_cart_tax: z
      .number()
      .meta({ description: 'Tax from catalog price for quote item in base currency.' }),
    base_catalog_price: z
      .number()
      .meta({ description: 'Catalog price for quote item in base currency.' }),
    base_catalog_price_incl_tax: z
      .number()
      .meta({ description: 'Catalog price with included tax for quote item in base currency.' }),
    cart_price: z.number().meta({ description: 'Cart price for quote item.' }),
    cart_price_incl_tax: z
      .number()
      .meta({ description: 'Cart price with included tax for quote item.' }),
    cart_tax: z.number().meta({ description: 'Tax from catalog price for quote item.' }),
    catalog_price: z.number().meta({ description: 'Catalog price for quote item.' }),
    catalog_price_incl_tax: z
      .number()
      .meta({ description: 'Catalog price with included tax for quote item.' }),
    cost: z.number().meta({ description: 'Cost for quote item.' }),
    extension_attributes:
      NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema.exactOptional(),
  })
  .meta({ description: 'Extension attribute for quote item totals model.' })

export type NegotiableQuoteDataNegotiableQuoteItemTotalsInterface = z.infer<
  typeof NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema
>

export const QuoteDataTotalsItemExtensionInterfaceSchema = z
  .object({
    negotiable_quote_item_totals:
      NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema.exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsItemInterface',
  })

export type QuoteDataTotalsItemExtensionInterface = z.infer<
  typeof QuoteDataTotalsItemExtensionInterfaceSchema
>

export const QuoteDataTotalsItemInterfaceSchema = z
  .object({
    base_discount_amount: z
      .number()
      .meta({ description: 'Discount amount in base currency. Otherwise, null.' })
      .exactOptional(),
    base_price: z.number().meta({ description: 'Item price in base currency.' }),
    base_price_incl_tax: z
      .number()
      .meta({ description: 'Price including tax in base currency. Otherwise, null.' })
      .exactOptional(),
    base_row_total: z.number().meta({ description: 'Row total in base currency.' }),
    base_row_total_incl_tax: z
      .number()
      .meta({ description: 'Row total including tax in base currency. Otherwise, null.' })
      .exactOptional(),
    base_tax_amount: z
      .number()
      .meta({ description: 'Tax amount in base currency. Otherwise, null.' })
      .exactOptional(),
    discount_amount: z
      .number()
      .meta({ description: 'Discount amount in quote currency. Otherwise, null.' })
      .exactOptional(),
    discount_percent: z
      .number()
      .meta({ description: 'Discount percent. Otherwise, null.' })
      .exactOptional(),
    extension_attributes: QuoteDataTotalsItemExtensionInterfaceSchema.exactOptional(),
    item_id: z.int().meta({ description: 'Item id' }),
    name: z.string().meta({ description: 'Product name. Otherwise, null.' }).exactOptional(),
    options: z.string().meta({ description: 'Item price in quote currency.' }),
    price: z.number().meta({ description: 'Item price in quote currency.' }),
    price_incl_tax: z
      .number()
      .meta({ description: 'Price including tax in quote currency. Otherwise, null.' })
      .exactOptional(),
    qty: z.number().meta({ description: 'Item quantity.' }),
    row_total: z.number().meta({ description: 'Row total in quote currency.' }),
    row_total_incl_tax: z
      .number()
      .meta({ description: 'Row total including tax in quote currency. Otherwise, null.' })
      .exactOptional(),
    row_total_with_discount: z
      .number()
      .meta({ description: 'Row total with discount in quote currency. Otherwise, null.' })
      .exactOptional(),
    tax_amount: z
      .number()
      .meta({ description: 'Tax amount in quote currency. Otherwise, null.' })
      .exactOptional(),
    tax_percent: z.number().meta({ description: 'Tax percent. Otherwise, null.' }).exactOptional(),
    weee_tax_applied: z.string().meta({ description: 'Item weee tax applied in quote currency.' }),
    weee_tax_applied_amount: z
      .number()
      .meta({ description: 'Item weee tax applied amount in quote currency.' }),
  })
  .meta({ description: 'Interface TotalsItemInterface' })

export type QuoteDataTotalsItemInterface = z.infer<typeof QuoteDataTotalsItemInterfaceSchema>

export const TaxDataGrandTotalRatesInterfaceSchema = z
  .object({
    percent: z.string().meta({ description: 'Tax percentage value' }),
    title: z.string().meta({ description: 'Rate title' }),
  })
  .meta({ description: 'Interface GrandTotalRatesInterface' })

export type TaxDataGrandTotalRatesInterface = z.infer<typeof TaxDataGrandTotalRatesInterfaceSchema>

export const TaxDataGrandTotalDetailsInterfaceSchema = z
  .object({
    amount: z.number().meta({ description: 'Tax amount value' }),
    group_id: z.int().meta({ description: 'Group identifier' }),
    rates: z.array(TaxDataGrandTotalRatesInterfaceSchema).meta({ description: 'Tax rates info' }),
  })
  .meta({ description: 'Interface GrandTotalDetailsInterface' })

export type TaxDataGrandTotalDetailsInterface = z.infer<
  typeof TaxDataGrandTotalDetailsInterfaceSchema
>

export const QuoteDataTotalSegmentExtensionInterfaceSchema = z
  .object({
    gift_cards: z.string().exactOptional(),
    gw_add_card: z.string().exactOptional(),
    gw_allow_gift_receipt: z.string().exactOptional(),
    gw_base_price: z.string().exactOptional(),
    gw_base_price_incl_tax: z.string().exactOptional(),
    gw_base_tax_amount: z.string().exactOptional(),
    gw_card_base_price: z.string().exactOptional(),
    gw_card_base_price_incl_tax: z.string().exactOptional(),
    gw_card_base_tax_amount: z.string().exactOptional(),
    gw_card_price: z.string().exactOptional(),
    gw_card_price_incl_tax: z.string().exactOptional(),
    gw_card_tax_amount: z.string().exactOptional(),
    gw_item_ids: z.array(z.string()).exactOptional(),
    gw_items_base_price: z.string().exactOptional(),
    gw_items_base_price_incl_tax: z.string().exactOptional(),
    gw_items_base_tax_amount: z.string().exactOptional(),
    gw_items_price: z.string().exactOptional(),
    gw_items_price_incl_tax: z.string().exactOptional(),
    gw_items_tax_amount: z.string().exactOptional(),
    gw_order_id: z.string().exactOptional(),
    gw_price: z.string().exactOptional(),
    gw_price_incl_tax: z.string().exactOptional(),
    gw_tax_amount: z.string().exactOptional(),
    tax_grandtotal_details: z.array(TaxDataGrandTotalDetailsInterfaceSchema).exactOptional(),
    vertex_tax_calculation_messages: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalSegmentInterface',
  })

export type QuoteDataTotalSegmentExtensionInterface = z.infer<
  typeof QuoteDataTotalSegmentExtensionInterfaceSchema
>

export const QuoteDataTotalSegmentInterfaceSchema = z
  .object({
    area: z.string().meta({ description: 'Display area code.' }).exactOptional(),
    code: z.string().meta({ description: 'Code' }),
    extension_attributes: QuoteDataTotalSegmentExtensionInterfaceSchema.exactOptional(),
    title: z.string().meta({ description: 'Total title' }).exactOptional(),
    value: z.number().meta({ description: 'Total value' }),
  })
  .meta({ description: 'Interface TotalsInterface' })

export type QuoteDataTotalSegmentInterface = z.infer<typeof QuoteDataTotalSegmentInterfaceSchema>

export const QuoteDataTotalsInterfaceSchema = z
  .object({
    base_currency_code: z.string().meta({ description: 'Base currency code' }).exactOptional(),
    base_discount_amount: z
      .number()
      .meta({ description: 'Discount amount in base currency' })
      .exactOptional(),
    base_grand_total: z
      .number()
      .meta({ description: 'Grand total in base currency' })
      .exactOptional(),
    base_shipping_amount: z
      .number()
      .meta({ description: 'Shipping amount in base currency' })
      .exactOptional(),
    base_shipping_discount_amount: z
      .number()
      .meta({ description: 'Shipping discount amount in base currency' })
      .exactOptional(),
    base_shipping_incl_tax: z
      .number()
      .meta({ description: 'Shipping including tax in base currency' })
      .exactOptional(),
    base_shipping_tax_amount: z
      .number()
      .meta({ description: 'Shipping tax amount in base currency' })
      .exactOptional(),
    base_subtotal: z.number().meta({ description: 'Subtotal in base currency' }).exactOptional(),
    base_subtotal_incl_tax: z
      .number()
      .meta({ description: 'Subtotal including tax in base currency' })
      .exactOptional(),
    base_subtotal_with_discount: z
      .number()
      .meta({ description: 'Subtotal in base currency with applied discount' })
      .exactOptional(),
    base_tax_amount: z
      .number()
      .meta({ description: 'Tax amount in base currency' })
      .exactOptional(),
    coupon_code: z.string().meta({ description: 'Applied coupon code' }).exactOptional(),
    discount_amount: z
      .number()
      .meta({ description: 'Discount amount in quote currency' })
      .exactOptional(),
    extension_attributes: QuoteDataTotalsExtensionInterfaceSchema.exactOptional(),
    grand_total: z.number().meta({ description: 'Grand total in quote currency' }).exactOptional(),
    items: z
      .array(QuoteDataTotalsItemInterfaceSchema)
      .meta({ description: 'Totals by items' })
      .exactOptional(),
    items_qty: z.int().meta({ description: 'Items qty' }).exactOptional(),
    quote_currency_code: z.string().meta({ description: 'Quote currency code' }).exactOptional(),
    shipping_amount: z
      .number()
      .meta({ description: 'Shipping amount in quote currency' })
      .exactOptional(),
    shipping_discount_amount: z
      .number()
      .meta({ description: 'Shipping discount amount in quote currency' })
      .exactOptional(),
    shipping_incl_tax: z
      .number()
      .meta({ description: 'Shipping including tax in quote currency' })
      .exactOptional(),
    shipping_tax_amount: z
      .number()
      .meta({ description: 'Shipping tax amount in quote currency' })
      .exactOptional(),
    subtotal: z.number().meta({ description: 'Subtotal in quote currency' }).exactOptional(),
    subtotal_incl_tax: z
      .number()
      .meta({ description: 'Subtotal including tax in quote currency' })
      .exactOptional(),
    subtotal_with_discount: z
      .number()
      .meta({ description: 'Subtotal in quote currency with applied discount' })
      .exactOptional(),
    tax_amount: z.number().meta({ description: 'Tax amount in quote currency' }).exactOptional(),
    total_segments: z
      .array(QuoteDataTotalSegmentInterfaceSchema)
      .meta({ description: 'Dynamically calculated totals' }),
    weee_tax_applied_amount: z
      .number()
      .meta({ description: 'Item weee tax applied amount in quote currency.' }),
  })
  .meta({ description: 'Interface TotalsInterface' })

export type QuoteDataTotalsInterface = z.infer<typeof QuoteDataTotalsInterfaceSchema>

export const CheckoutDataPaymentDetailsInterfaceSchema = z
  .object({
    extension_attributes: CheckoutDataPaymentDetailsExtensionInterfaceSchema.exactOptional(),
    payment_methods: z.array(QuoteDataPaymentMethodInterfaceSchema),
    totals: QuoteDataTotalsInterfaceSchema,
  })
  .meta({ description: 'Interface PaymentDetailsInterface' })

export type CheckoutDataPaymentDetailsInterface = z.infer<
  typeof CheckoutDataPaymentDetailsInterfaceSchema
>

export const CheckoutDataShippingInformationExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\ShippingInformationInterface',
  })

export type CheckoutDataShippingInformationExtensionInterface = z.infer<
  typeof CheckoutDataShippingInformationExtensionInterfaceSchema
>

export const QuoteDataAddressExtensionInterfaceSchema = z
  .object({
    checkout_fields: z.array(FrameworkAttributeInterfaceSchema).exactOptional(),
    gift_registry_id: z.int().exactOptional(),
  })
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\AddressInterface',
  })

export type QuoteDataAddressExtensionInterface = z.infer<
  typeof QuoteDataAddressExtensionInterfaceSchema
>

export const QuoteDataAddressInterfaceSchema = z
  .object({
    city: z.string().meta({ description: 'City name' }),
    company: z.string().meta({ description: 'Company' }).exactOptional(),
    country_id: z.string().meta({ description: 'Country id' }),
    custom_attributes: z
      .array(FrameworkAttributeInterfaceSchema)
      .meta({ description: 'Custom attributes values.' })
      .exactOptional(),
    customer_address_id: z.int().meta({ description: 'Customer address id' }).exactOptional(),
    customer_id: z.int().meta({ description: 'Customer id' }).exactOptional(),
    email: z.string().meta({ description: 'Billing/shipping email' }),
    extension_attributes: QuoteDataAddressExtensionInterfaceSchema.exactOptional(),
    fax: z.string().meta({ description: 'Fax number' }).exactOptional(),
    firstname: z.string().meta({ description: 'First name' }),
    id: z.int().meta({ description: 'Id' }).exactOptional(),
    lastname: z.string().meta({ description: 'Last name' }),
    middlename: z.string().meta({ description: 'Middle name' }).exactOptional(),
    postcode: z.string().meta({ description: 'Postcode' }),
    prefix: z.string().meta({ description: 'Prefix' }).exactOptional(),
    region: z.string().meta({ description: 'Region name' }),
    region_code: z.string().meta({ description: 'Region code' }),
    region_id: z.int().meta({ description: 'Region id' }),
    same_as_billing: z.int().meta({ description: 'Same as billing flag' }).exactOptional(),
    save_in_address_book: z
      .int()
      .meta({ description: 'Save in address book flag' })
      .exactOptional(),
    street: z.array(z.string()).meta({ description: 'Street' }),
    suffix: z.string().meta({ description: 'Suffix' }).exactOptional(),
    telephone: z.string().meta({ description: 'Telephone number' }),
    vat_id: z.string().meta({ description: 'Vat id' }).exactOptional(),
  })
  .meta({ description: 'Interface AddressInterface' })

export type QuoteDataAddressInterface = z.infer<typeof QuoteDataAddressInterfaceSchema>

export const CheckoutDataShippingInformationInterfaceSchema = z
  .object({
    billing_address: QuoteDataAddressInterfaceSchema.exactOptional(),
    custom_attributes: z
      .array(FrameworkAttributeInterfaceSchema)
      .meta({ description: 'Custom attributes values.' })
      .exactOptional(),
    extension_attributes: CheckoutDataShippingInformationExtensionInterfaceSchema.exactOptional(),
    shipping_address: QuoteDataAddressInterfaceSchema,
    shipping_carrier_code: z.string().meta({ description: 'Carrier code' }),
    shipping_method_code: z.string().meta({ description: 'Shipping method code' }),
  })
  .meta({ description: 'Interface ShippingInformationInterface' })

export type CheckoutDataShippingInformationInterface = z.infer<
  typeof CheckoutDataShippingInformationInterfaceSchema
>

export const CheckoutDataTotalsInformationExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\TotalsInformationInterface',
  })

export type CheckoutDataTotalsInformationExtensionInterface = z.infer<
  typeof CheckoutDataTotalsInformationExtensionInterfaceSchema
>

export const CheckoutDataTotalsInformationInterfaceSchema = z
  .object({
    address: QuoteDataAddressInterfaceSchema,
    custom_attributes: z
      .array(FrameworkAttributeInterfaceSchema)
      .meta({ description: 'Custom attributes values.' })
      .exactOptional(),
    extension_attributes: CheckoutDataTotalsInformationExtensionInterfaceSchema.exactOptional(),
    shipping_carrier_code: z.string().meta({ description: 'Carrier code' }).exactOptional(),
    shipping_method_code: z.string().meta({ description: 'Shipping method code' }).exactOptional(),
  })
  .meta({ description: 'Interface TotalsInformationInterface' })

export type CheckoutDataTotalsInformationInterface = z.infer<
  typeof CheckoutDataTotalsInformationInterfaceSchema
>

export const CmsDataBlockInterfaceSchema = z
  .object({
    active: z.boolean().meta({ description: 'Active' }).exactOptional(),
    content: z.string().meta({ description: 'Content' }).exactOptional(),
    creation_time: z.string().meta({ description: 'Creation time' }).exactOptional(),
    id: z.int().meta({ description: 'ID' }).exactOptional(),
    identifier: z.string().meta({ description: 'Identifier' }),
    title: z.string().meta({ description: 'Title' }).exactOptional(),
    update_time: z.string().meta({ description: 'Update time' }).exactOptional(),
  })
  .meta({ description: 'CMS block interface.' })

export type CmsDataBlockInterface = z.infer<typeof CmsDataBlockInterfaceSchema>

export const CmsDataBlockSearchResultsInterfaceSchema = z
  .object({
    items: z.array(CmsDataBlockInterfaceSchema).meta({ description: 'Blocks list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface for cms block search results.' })

export type CmsDataBlockSearchResultsInterface = z.infer<
  typeof CmsDataBlockSearchResultsInterfaceSchema
>

export const CmsDataPageInterfaceSchema = z
  .object({
    active: z.boolean().meta({ description: 'Active' }).exactOptional(),
    content: z.string().meta({ description: 'Content' }).exactOptional(),
    content_heading: z.string().meta({ description: 'Content heading' }).exactOptional(),
    creation_time: z.string().meta({ description: 'Creation time' }).exactOptional(),
    custom_layout_update_xml: z
      .string()
      .meta({ description: 'Custom layout update xml' })
      .exactOptional(),
    custom_root_template: z.string().meta({ description: 'Custom root template' }).exactOptional(),
    custom_theme: z.string().meta({ description: 'Custom theme' }).exactOptional(),
    custom_theme_from: z.string().meta({ description: 'Custom theme from' }).exactOptional(),
    custom_theme_to: z.string().meta({ description: 'Custom theme to' }).exactOptional(),
    id: z.int().meta({ description: 'ID' }).exactOptional(),
    identifier: z.string().meta({ description: 'Identifier' }),
    layout_update_xml: z.string().meta({ description: 'Layout update xml' }).exactOptional(),
    meta_description: z.string().meta({ description: 'Meta description' }).exactOptional(),
    meta_keywords: z.string().meta({ description: 'Meta keywords' }).exactOptional(),
    meta_title: z.string().meta({ description: 'Meta title' }).exactOptional(),
    page_layout: z.string().meta({ description: 'Page layout' }).exactOptional(),
    sort_order: z.string().meta({ description: 'Sort order' }).exactOptional(),
    title: z.string().meta({ description: 'Title' }).exactOptional(),
    update_time: z.string().meta({ description: 'Update time' }).exactOptional(),
  })
  .meta({ description: 'CMS page interface.' })

export type CmsDataPageInterface = z.infer<typeof CmsDataPageInterfaceSchema>

export const CmsDataPageSearchResultsInterfaceSchema = z
  .object({
    items: z.array(CmsDataPageInterfaceSchema).meta({ description: 'Pages list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface for cms page search results.' })

export type CmsDataPageSearchResultsInterface = z.infer<
  typeof CmsDataPageSearchResultsInterfaceSchema
>

export const CompanyCreditDataCreditBalanceOptionsInterfaceSchema = z
  .object({
    currency_base: z.string().meta({ description: 'Currency base.' }),
    currency_display: z.string().meta({ description: 'Currency display.' }),
    order_increment: z.string().meta({ description: 'Order increment.' }),
    purchase_order: z.string().meta({ description: 'Purchase order number.' }),
  })
  .meta({ description: 'Credit balance data transfer object interface.' })

export type CompanyCreditDataCreditBalanceOptionsInterface = z.infer<
  typeof CompanyCreditDataCreditBalanceOptionsInterfaceSchema
>

export const CompanyCreditDataCreditDataInterfaceSchema = z
  .object({
    available_limit: z.number().meta({ description: 'Available Limit.' }).exactOptional(),
    balance: z.number().meta({ description: 'Balance.' }).exactOptional(),
    company_id: z.int().meta({ description: 'Company id.' }).exactOptional(),
    credit_limit: z.number().meta({ description: 'Credit Limit.' }).exactOptional(),
    currency_code: z.string().meta({ description: 'Currency Code.' }).exactOptional(),
    exceed_limit: z.boolean().meta({ description: 'Exceed Limit.' }),
    id: z.int().meta({ description: 'ID.' }).exactOptional(),
  })
  .meta({ description: 'Credit Data interface.' })

export type CompanyCreditDataCreditDataInterface = z.infer<
  typeof CompanyCreditDataCreditDataInterfaceSchema
>

export const CompanyCreditDataCreditLimitExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\CompanyCredit\\Api\\Data\\CreditLimitInterface',
  })

export type CompanyCreditDataCreditLimitExtensionInterface = z.infer<
  typeof CompanyCreditDataCreditLimitExtensionInterfaceSchema
>

export const CompanyCreditDataCreditLimitInterfaceSchema = z
  .object({
    available_limit: z.number().meta({ description: 'Available Limit.' }).exactOptional(),
    balance: z.number().meta({ description: 'Balance.' }).exactOptional(),
    company_id: z.int().meta({ description: 'Company id.' }).exactOptional(),
    credit_comment: z
      .string()
      .meta({ description: 'Credit comment for company credit history.' })
      .exactOptional(),
    credit_limit: z.number().meta({ description: 'Credit Limit.' }).exactOptional(),
    currency_code: z.string().meta({ description: 'Currency Code.' }).exactOptional(),
    exceed_limit: z.boolean().meta({ description: 'Exceed Limit.' }),
    extension_attributes: CompanyCreditDataCreditLimitExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'ID.' }).exactOptional(),
  })
  .meta({ description: 'Credit Limit data transfer object interface.' })

export type CompanyCreditDataCreditLimitInterface = z.infer<
  typeof CompanyCreditDataCreditLimitInterfaceSchema
>

export const CompanyCreditDataCreditLimitSearchResultsInterfaceSchema = z
  .object({
    items: z
      .array(CompanyCreditDataCreditDataInterfaceSchema)
      .meta({ description: 'Credit Limit list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface for Credit Limit search results.' })

export type CompanyCreditDataCreditLimitSearchResultsInterface = z.infer<
  typeof CompanyCreditDataCreditLimitSearchResultsInterfaceSchema
>

export const CompanyCreditDataHistoryDataInterfaceSchema = z
  .object({
    amount: z.number().meta({ description: 'Amount.' }),
    available_limit: z.number().meta({ description: 'Available limit.' }).exactOptional(),
    balance: z.number().meta({ description: 'Outstanding balance.' }),
    comment: z.string().meta({ description: 'Comment.' }).exactOptional(),
    company_credit_id: z.int().meta({ description: 'Company credit id.' }).exactOptional(),
    credit_limit: z.number().meta({ description: 'Credit limit.' }),
    currency_credit: z.string().meta({ description: 'Currency code of credit.' }).exactOptional(),
    currency_operation: z
      .string()
      .meta({ description: 'Currency code of operation.' })
      .exactOptional(),
    datetime: z.string().meta({ description: 'Operation datetime.' }).exactOptional(),
    id: z.int().meta({ description: 'ID.' }).exactOptional(),
    purchase_order: z.string().meta({ description: 'Purchase Order number.' }).exactOptional(),
    rate: z
      .number()
      .meta({ description: 'Currency rate between credit and operation currencies.' }),
    rate_credit: z
      .number()
      .meta({ description: 'Rate between credit and base currencies.' })
      .exactOptional(),
    type: z.int().meta({ description: 'Type of operation.' }).exactOptional(),
    user_id: z.int().meta({ description: 'User Id.' }).exactOptional(),
    user_type: z
      .int()
      .meta({ description: 'User type: integration, admin, customer.' })
      .exactOptional(),
  })
  .meta({ description: 'History data transfer object interface.' })

export type CompanyCreditDataHistoryDataInterface = z.infer<
  typeof CompanyCreditDataHistoryDataInterfaceSchema
>

export const CompanyCreditDataHistorySearchResultsInterfaceSchema = z
  .object({
    items: z
      .array(CompanyCreditDataHistoryDataInterfaceSchema)
      .meta({ description: 'History list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface for History search results.' })

export type CompanyCreditDataHistorySearchResultsInterface = z.infer<
  typeof CompanyCreditDataHistorySearchResultsInterfaceSchema
>

export const CompanyDataCompanyCustomerExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyCustomerInterface',
  })

export type CompanyDataCompanyCustomerExtensionInterface = z.infer<
  typeof CompanyDataCompanyCustomerExtensionInterfaceSchema
>

export const CompanyDataCompanyCustomerInterfaceSchema = z
  .object({
    company_id: z.int().meta({ description: 'Company ID.' }).exactOptional(),
    customer_id: z.int().meta({ description: 'Customer ID.' }).exactOptional(),
    extension_attributes: CompanyDataCompanyCustomerExtensionInterfaceSchema.exactOptional(),
    job_title: z.string().meta({ description: 'Get job title.' }).exactOptional(),
    status: z.int().meta({ description: 'Customer status.' }).exactOptional(),
    telephone: z.string().meta({ description: 'Get telephone.' }).exactOptional(),
  })
  .meta({ description: 'Extended customer custom attributes interface.' })

export type CompanyDataCompanyCustomerInterface = z.infer<
  typeof CompanyDataCompanyCustomerInterfaceSchema
>

export const NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CompanyQuoteConfigInterface',
  })

export type NegotiableQuoteDataCompanyQuoteConfigExtensionInterface = z.infer<
  typeof NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema
>

export const NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema = z
  .object({
    company_id: z.string().meta({ description: 'Company id' }).exactOptional(),
    extension_attributes:
      NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema.exactOptional(),
    is_quote_enabled: z.boolean().meta({ description: 'Quote enabled for company' }),
  })
  .meta({ description: 'Interface CompanyQuoteConfigInterface' })

export type NegotiableQuoteDataCompanyQuoteConfigInterface = z.infer<
  typeof NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema
>

export const CompanyDataCompanyExtensionInterfaceSchema = z
  .object({
    applicable_payment_method: z.int().exactOptional(),
    available_payment_methods: z.string().exactOptional(),
    quote_config: NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema.exactOptional(),
    use_config_settings: z.int().exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyInterface',
  })

export type CompanyDataCompanyExtensionInterface = z.infer<
  typeof CompanyDataCompanyExtensionInterfaceSchema
>

export const CompanyDataCompanyInterfaceSchema = z
  .object({
    city: z.string().meta({ description: 'City.' }).exactOptional(),
    comment: z.string().meta({ description: 'Comment.' }).exactOptional(),
    company_email: z.string().meta({ description: 'Company email.' }).exactOptional(),
    company_name: z.string().meta({ description: 'Company name.' }).exactOptional(),
    country_id: z.string().meta({ description: 'Country.' }).exactOptional(),
    customer_group_id: z.int().meta({ description: 'Customer Group Id.' }),
    extension_attributes: CompanyDataCompanyExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'Id.' }).exactOptional(),
    legal_name: z.string().meta({ description: 'Legal name.' }).exactOptional(),
    postcode: z.string().meta({ description: 'Postcode.' }).exactOptional(),
    region: z.string().meta({ description: 'Region.' }).exactOptional(),
    region_id: z.string().meta({ description: 'Region Id.' }).exactOptional(),
    reject_reason: z.string().meta({ description: 'Reject Reason.' }),
    rejected_at: z.string().meta({ description: 'Rejected at time.' }),
    reseller_id: z.string().meta({ description: 'Reseller Id.' }).exactOptional(),
    sales_representative_id: z.int().meta({ description: 'Sales Representative Id.' }),
    status: z.int().meta({ description: 'Status.' }).exactOptional(),
    street: z.array(z.string()).meta({ description: 'Street.' }),
    super_user_id: z.int().meta({ description: 'Company admin customer id.' }),
    telephone: z.string().meta({ description: 'Telephone.' }).exactOptional(),
    vat_tax_id: z.string().meta({ description: 'Vat tax id.' }).exactOptional(),
  })
  .meta({ description: 'Interface for Company entity.' })

export type CompanyDataCompanyInterface = z.infer<typeof CompanyDataCompanyInterfaceSchema>

export const CompanyDataCompanyOrderExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyOrderInterface',
  })

export type CompanyDataCompanyOrderExtensionInterface = z.infer<
  typeof CompanyDataCompanyOrderExtensionInterfaceSchema
>

export const CompanyDataCompanyOrderInterfaceSchema = z
  .object({
    company_id: z.int().meta({ description: 'Company ID.' }).exactOptional(),
    company_name: z.string().meta({ description: 'Company name.' }).exactOptional(),
    extension_attributes: CompanyDataCompanyOrderExtensionInterfaceSchema.exactOptional(),
    order_id: z.int().meta({ description: 'Order ID.' }).exactOptional(),
  })
  .meta({
    description:
      'Order company extension attributes interface. Adds new company attributes to orders.',
  })

export type CompanyDataCompanyOrderInterface = z.infer<
  typeof CompanyDataCompanyOrderInterfaceSchema
>

export const CompanyDataCompanySearchResultsInterfaceSchema = z
  .object({
    items: z.array(CompanyDataCompanyInterfaceSchema).meta({ description: 'Companies list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface for company search results' })

export type CompanyDataCompanySearchResultsInterface = z.infer<
  typeof CompanyDataCompanySearchResultsInterfaceSchema
>

export const CompanyDataHierarchyExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\HierarchyInterface',
  })

export type CompanyDataHierarchyExtensionInterface = z.infer<
  typeof CompanyDataHierarchyExtensionInterfaceSchema
>

export const CompanyDataHierarchyInterfaceSchema = z
  .object({
    entity_id: z.int().meta({ description: 'Entity ID.' }).exactOptional(),
    entity_type: z.string().meta({ description: 'Entity type.' }).exactOptional(),
    extension_attributes: CompanyDataHierarchyExtensionInterfaceSchema.exactOptional(),
    structure_id: z.int().meta({ description: 'Structure ID.' }).exactOptional(),
    structure_parent_id: z.int().meta({ description: 'Structure parent ID.' }).exactOptional(),
  })
  .meta({ description: 'Company hierarchy DTO interface for WebAPI.' })

export type CompanyDataHierarchyInterface = z.infer<typeof CompanyDataHierarchyInterfaceSchema>

export const CompanyDataPermissionInterfaceSchema = z
  .object({
    id: z.int().meta({ description: 'Id.' }).exactOptional(),
    permission: z.string().meta({ description: 'Permission.' }),
    resource_id: z.string().meta({ description: 'Resource id.' }),
    role_id: z.int().meta({ description: 'Role id.' }).exactOptional(),
  })
  .meta({ description: 'Permission interface.' })

export type CompanyDataPermissionInterface = z.infer<typeof CompanyDataPermissionInterfaceSchema>

export const CompanyDataRoleExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\RoleInterface',
  })

export type CompanyDataRoleExtensionInterface = z.infer<
  typeof CompanyDataRoleExtensionInterfaceSchema
>

export const CompanyDataRoleInterfaceSchema = z
  .object({
    company_id: z.int().meta({ description: 'Company id.' }).exactOptional(),
    extension_attributes: CompanyDataRoleExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'Role id.' }).exactOptional(),
    permissions: z
      .array(CompanyDataPermissionInterfaceSchema)
      .meta({ description: 'Permissions.' }),
    role_name: z.string().meta({ description: 'Role name.' }).exactOptional(),
  })
  .meta({ description: 'Role data transfer object interface.' })

export type CompanyDataRoleInterface = z.infer<typeof CompanyDataRoleInterfaceSchema>

export const CompanyDataRoleSearchResultsInterfaceSchema = z
  .object({
    items: z.array(CompanyDataRoleInterfaceSchema).meta({ description: 'Roles list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface for role search results.' })

export type CompanyDataRoleSearchResultsInterface = z.infer<
  typeof CompanyDataRoleSearchResultsInterfaceSchema
>

export const CompanyDataTeamExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\TeamInterface',
  })

export type CompanyDataTeamExtensionInterface = z.infer<
  typeof CompanyDataTeamExtensionInterfaceSchema
>

export const CompanyDataTeamInterfaceSchema = z
  .object({
    custom_attributes: z
      .array(FrameworkAttributeInterfaceSchema)
      .meta({ description: 'Custom attributes values.' })
      .exactOptional(),
    description: z.string().meta({ description: 'Description' }).exactOptional(),
    extension_attributes: CompanyDataTeamExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'ID' }).exactOptional(),
    name: z.string().meta({ description: 'Name' }).exactOptional(),
  })
  .meta({ description: 'Team interface' })

export type CompanyDataTeamInterface = z.infer<typeof CompanyDataTeamInterfaceSchema>

export const CompanyDataTeamSearchResultsInterfaceSchema = z
  .object({
    items: z.array(CompanyDataTeamInterfaceSchema).meta({ description: 'Teams list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface for company team search results' })

export type CompanyDataTeamSearchResultsInterface = z.infer<
  typeof CompanyDataTeamSearchResultsInterfaceSchema
>

export const CustomerDataAddressExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\AddressInterface',
  })

export type CustomerDataAddressExtensionInterface = z.infer<
  typeof CustomerDataAddressExtensionInterfaceSchema
>

export const CustomerDataRegionExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\RegionInterface',
  })

export type CustomerDataRegionExtensionInterface = z.infer<
  typeof CustomerDataRegionExtensionInterfaceSchema
>

export const CustomerDataRegionInterfaceSchema = z
  .object({
    extension_attributes: CustomerDataRegionExtensionInterfaceSchema.exactOptional(),
    region: z.string().meta({ description: 'Region' }),
    region_code: z.string().meta({ description: 'Region code' }),
    region_id: z.int().meta({ description: 'Region id' }),
  })
  .meta({ description: 'Customer address region interface.' })

export type CustomerDataRegionInterface = z.infer<typeof CustomerDataRegionInterfaceSchema>

export const CustomerDataAddressInterfaceSchema = z
  .object({
    city: z.string().meta({ description: 'City name' }).exactOptional(),
    company: z.string().meta({ description: 'Company' }).exactOptional(),
    country_id: z
      .string()
      .meta({ description: 'Country code in ISO_3166-2 format' })
      .exactOptional(),
    custom_attributes: z
      .array(FrameworkAttributeInterfaceSchema)
      .meta({ description: 'Custom attributes values.' })
      .exactOptional(),
    customer_id: z.int().meta({ description: 'Customer ID' }).exactOptional(),
    default_billing: z
      .boolean()
      .meta({ description: 'If this address is default billing address' })
      .exactOptional(),
    default_shipping: z
      .boolean()
      .meta({ description: 'If this address is default shipping address.' })
      .exactOptional(),
    extension_attributes: CustomerDataAddressExtensionInterfaceSchema.exactOptional(),
    fax: z.string().meta({ description: 'Fax number' }).exactOptional(),
    firstname: z.string().meta({ description: 'First name' }).exactOptional(),
    id: z.int().meta({ description: 'ID' }).exactOptional(),
    lastname: z.string().meta({ description: 'Last name' }).exactOptional(),
    middlename: z.string().meta({ description: 'Middle name' }).exactOptional(),
    postcode: z.string().meta({ description: 'Postcode' }).exactOptional(),
    prefix: z.string().meta({ description: 'Prefix' }).exactOptional(),
    region: CustomerDataRegionInterfaceSchema.exactOptional(),
    region_id: z.int().meta({ description: 'Region ID' }).exactOptional(),
    street: z.array(z.string()).meta({ description: 'Street' }).exactOptional(),
    suffix: z.string().meta({ description: 'Suffix' }).exactOptional(),
    telephone: z.string().meta({ description: 'Telephone number' }).exactOptional(),
    vat_id: z.string().meta({ description: 'Vat id' }).exactOptional(),
  })
  .meta({ description: 'Customer address interface.' })

export type CustomerDataAddressInterface = z.infer<typeof CustomerDataAddressInterfaceSchema>

type CustomerDataOptionInterfaceType = {
  label: string
  options?: CustomerDataOptionInterfaceType[]
  value?: string
}

export const CustomerDataOptionInterfaceSchema: z.ZodType<CustomerDataOptionInterfaceType> = z
  .object({
    label: z.string().meta({ description: 'Option label' }),
    options: z
      .array(z.lazy(() => CustomerDataOptionInterfaceSchema))
      .meta({ description: 'Nested options' })
      .exactOptional(),
    value: z.string().meta({ description: 'Option value' }).exactOptional(),
  })
  .meta({ description: 'Option interface.' })

export type CustomerDataOptionInterface = z.infer<typeof CustomerDataOptionInterfaceSchema>

export const CustomerDataValidationRuleInterfaceSchema = z
  .object({
    name: z.string().meta({ description: 'Validation rule name' }),
    value: z.string().meta({ description: 'Validation rule value' }),
  })
  .meta({ description: 'Validation rule interface.' })

export type CustomerDataValidationRuleInterface = z.infer<
  typeof CustomerDataValidationRuleInterfaceSchema
>

export const CustomerDataAttributeMetadataInterfaceSchema = z
  .object({
    attribute_code: z.string().meta({ description: 'Code of the attribute.' }),
    backend_type: z.string().meta({ description: 'Backend type.' }),
    data_model: z.string().meta({ description: 'Data model for attribute.' }),
    frontend_class: z
      .string()
      .meta({ description: 'Class which is used to display the attribute on frontend.' }),
    frontend_input: z.string().meta({ description: 'HTML for input element.' }),
    frontend_label: z
      .string()
      .meta({ description: 'Label which supposed to be displayed on frontend.' }),
    input_filter: z.string().meta({ description: 'Template used for input (e.g. "date")' }),
    is_filterable_in_grid: z
      .boolean()
      .meta({ description: 'It is filterable in customer grid' })
      .exactOptional(),
    is_searchable_in_grid: z
      .boolean()
      .meta({ description: 'It is searchable in customer grid' })
      .exactOptional(),
    is_used_in_grid: z
      .boolean()
      .meta({ description: 'It is used in customer grid' })
      .exactOptional(),
    is_visible_in_grid: z
      .boolean()
      .meta({ description: 'It is visible in customer grid' })
      .exactOptional(),
    multiline_count: z.int().meta({ description: 'Of lines of the attribute value.' }),
    note: z.string().meta({ description: 'The note attribute for the element.' }),
    options: z
      .array(CustomerDataOptionInterfaceSchema)
      .meta({ description: 'Options of the attribute (key => value pairs for select)' }),
    required: z.boolean().meta({ description: 'Attribute is required.' }),
    sort_order: z.int().meta({ description: 'Attributes sort order.' }),
    store_label: z.string().meta({ description: 'Label of the store.' }),
    system: z.boolean().meta({ description: 'This is a system attribute.' }),
    user_defined: z
      .boolean()
      .meta({ description: 'Current attribute has been defined by a user.' }),
    validation_rules: z
      .array(CustomerDataValidationRuleInterfaceSchema)
      .meta({ description: 'Validation rules.' }),
    visible: z.boolean().meta({ description: 'Attribute is visible on frontend.' }),
  })
  .meta({ description: 'Customer attribute metadata interface.' })

export type CustomerDataAttributeMetadataInterface = z.infer<
  typeof CustomerDataAttributeMetadataInterfaceSchema
>

export const CustomerDataCustomerExtensionInterfaceSchema = z
  .object({
    amazon_id: z.string().exactOptional(),
    company_attributes: CompanyDataCompanyCustomerInterfaceSchema.exactOptional(),
    is_subscribed: z.boolean().exactOptional(),
    vertex_customer_code: z.string().exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\CustomerInterface',
  })

export type CustomerDataCustomerExtensionInterface = z.infer<
  typeof CustomerDataCustomerExtensionInterfaceSchema
>

export const CustomerDataCustomerInterfaceSchema = z
  .object({
    addresses: z
      .array(CustomerDataAddressInterfaceSchema)
      .meta({ description: 'Customer addresses.' })
      .exactOptional(),
    confirmation: z.string().meta({ description: 'Confirmation' }).exactOptional(),
    created_at: z.string().meta({ description: 'Created at time' }).exactOptional(),
    created_in: z.string().meta({ description: 'Created in area' }).exactOptional(),
    custom_attributes: z
      .array(FrameworkAttributeInterfaceSchema)
      .meta({ description: 'Custom attributes values.' })
      .exactOptional(),
    default_billing: z.string().meta({ description: 'Default billing address id' }).exactOptional(),
    default_shipping: z
      .string()
      .meta({ description: 'Default shipping address id' })
      .exactOptional(),
    disable_auto_group_change: z
      .int()
      .meta({ description: 'Disable auto group change flag.' })
      .exactOptional(),
    dob: z.string().meta({ description: 'Date of birth' }).exactOptional(),
    email: z.string().meta({ description: 'Email address' }),
    extension_attributes: CustomerDataCustomerExtensionInterfaceSchema.exactOptional(),
    firstname: z.string().meta({ description: 'First name' }),
    gender: z.int().meta({ description: 'Gender' }).exactOptional(),
    group_id: z.int().meta({ description: 'Group id' }).exactOptional(),
    id: z.int().meta({ description: 'Customer id' }).exactOptional(),
    lastname: z.string().meta({ description: 'Last name' }),
    middlename: z.string().meta({ description: 'Middle name' }).exactOptional(),
    prefix: z.string().meta({ description: 'Prefix' }).exactOptional(),
    store_id: z.int().meta({ description: 'Store id' }).exactOptional(),
    suffix: z.string().meta({ description: 'Suffix' }).exactOptional(),
    taxvat: z.string().meta({ description: 'Tax Vat' }).exactOptional(),
    updated_at: z.string().meta({ description: 'Updated at time' }).exactOptional(),
    website_id: z.int().meta({ description: 'Website id' }).exactOptional(),
  })
  .meta({ description: 'Customer interface.' })

export type CustomerDataCustomerInterface = z.infer<typeof CustomerDataCustomerInterfaceSchema>

export const CustomerDataCustomerSearchResultsInterfaceSchema = z
  .object({
    items: z.array(CustomerDataCustomerInterfaceSchema).meta({ description: 'Customers list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface for customer search results.' })

export type CustomerDataCustomerSearchResultsInterface = z.infer<
  typeof CustomerDataCustomerSearchResultsInterfaceSchema
>

export const CustomerDataGroupExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\GroupInterface',
  })

export type CustomerDataGroupExtensionInterface = z.infer<
  typeof CustomerDataGroupExtensionInterfaceSchema
>

export const CustomerDataGroupInterfaceSchema = z
  .object({
    code: z.string().meta({ description: 'Code' }),
    extension_attributes: CustomerDataGroupExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'Id' }).exactOptional(),
    tax_class_id: z.int().meta({ description: 'Tax class id' }),
    tax_class_name: z.string().meta({ description: 'Tax class name' }).exactOptional(),
  })
  .meta({ description: 'Customer group interface.' })

export type CustomerDataGroupInterface = z.infer<typeof CustomerDataGroupInterfaceSchema>

export const CustomerDataGroupSearchResultsInterfaceSchema = z
  .object({
    items: z.array(CustomerDataGroupInterfaceSchema).meta({ description: 'Customer groups list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface for customer groups search results.' })

export type CustomerDataGroupSearchResultsInterface = z.infer<
  typeof CustomerDataGroupSearchResultsInterfaceSchema
>

export const CustomerDataValidationResultsInterfaceSchema = z
  .object({
    messages: z
      .array(z.string())
      .meta({
        description:
          'Error messages as array in case of validation failure, else return empty array.',
      }),
    valid: z.boolean().meta({ description: 'If the provided data is valid.' }),
  })
  .meta({ description: 'Validation results interface.' })

export type CustomerDataValidationResultsInterface = z.infer<
  typeof CustomerDataValidationResultsInterfaceSchema
>

export const DirectoryDataCountryInformationExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CountryInformationInterface',
  })

export type DirectoryDataCountryInformationExtensionInterface = z.infer<
  typeof DirectoryDataCountryInformationExtensionInterfaceSchema
>

export const DirectoryDataRegionInformationExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\RegionInformationInterface',
  })

export type DirectoryDataRegionInformationExtensionInterface = z.infer<
  typeof DirectoryDataRegionInformationExtensionInterfaceSchema
>

export const DirectoryDataRegionInformationInterfaceSchema = z
  .object({
    code: z.string().meta({ description: 'Region code' }),
    extension_attributes: DirectoryDataRegionInformationExtensionInterfaceSchema.exactOptional(),
    id: z.string().meta({ description: 'Region id' }),
    name: z.string().meta({ description: 'Region name' }),
  })
  .meta({ description: 'Region Information interface.' })

export type DirectoryDataRegionInformationInterface = z.infer<
  typeof DirectoryDataRegionInformationInterfaceSchema
>

export const DirectoryDataCountryInformationInterfaceSchema = z
  .object({
    available_regions: z
      .array(DirectoryDataRegionInformationInterfaceSchema)
      .meta({ description: 'The available regions for the store.' })
      .exactOptional(),
    extension_attributes: DirectoryDataCountryInformationExtensionInterfaceSchema.exactOptional(),
    full_name_english: z
      .string()
      .meta({ description: 'The country full name (in English) for the store.' }),
    full_name_locale: z
      .string()
      .meta({ description: 'The country full name (in store locale) for the store.' }),
    id: z.string().meta({ description: 'The country id for the store.' }),
    three_letter_abbreviation: z
      .string()
      .meta({ description: 'The country 3 letter abbreviation for the store.' }),
    two_letter_abbreviation: z
      .string()
      .meta({ description: 'The country 2 letter abbreviation for the store.' }),
  })
  .meta({ description: 'Country Information interface.' })

export type DirectoryDataCountryInformationInterface = z.infer<
  typeof DirectoryDataCountryInformationInterfaceSchema
>

export const DirectoryDataCurrencyInformationExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CurrencyInformationInterface',
  })

export type DirectoryDataCurrencyInformationExtensionInterface = z.infer<
  typeof DirectoryDataCurrencyInformationExtensionInterfaceSchema
>

export const DirectoryDataExchangeRateExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\ExchangeRateInterface',
  })

export type DirectoryDataExchangeRateExtensionInterface = z.infer<
  typeof DirectoryDataExchangeRateExtensionInterfaceSchema
>

export const DirectoryDataExchangeRateInterfaceSchema = z
  .object({
    currency_to: z
      .string()
      .meta({ description: 'The currency code associated with the exchange rate.' }),
    extension_attributes: DirectoryDataExchangeRateExtensionInterfaceSchema.exactOptional(),
    rate: z
      .number()
      .meta({
        description: "The exchange rate for the associated currency and the store's base currency.",
      }),
  })
  .meta({ description: 'Exchange Rate interface.' })

export type DirectoryDataExchangeRateInterface = z.infer<
  typeof DirectoryDataExchangeRateInterfaceSchema
>

export const DirectoryDataCurrencyInformationInterfaceSchema = z
  .object({
    available_currency_codes: z
      .array(z.string())
      .meta({ description: 'The list of allowed currency codes for the store.' }),
    base_currency_code: z.string().meta({ description: 'The base currency code for the store.' }),
    base_currency_symbol: z
      .string()
      .meta({ description: 'The currency symbol of the base currency for the store.' }),
    default_display_currency_code: z
      .string()
      .meta({ description: 'The default display currency code for the store.' }),
    default_display_currency_symbol: z
      .string()
      .meta({ description: 'The currency symbol of the default display currency for the store.' }),
    exchange_rates: z
      .array(DirectoryDataExchangeRateInterfaceSchema)
      .meta({ description: 'The list of exchange rate information for the store.' }),
    extension_attributes: DirectoryDataCurrencyInformationExtensionInterfaceSchema.exactOptional(),
  })
  .meta({ description: 'Currency Information interface.' })

export type DirectoryDataCurrencyInformationInterface = z.infer<
  typeof DirectoryDataCurrencyInformationInterfaceSchema
>

export const EavDataAttributeGroupExtensionInterfaceSchema = z
  .object({
    attribute_group_code: z.string().exactOptional(),
    sort_order: z.string().exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeGroupInterface',
  })

export type EavDataAttributeGroupExtensionInterface = z.infer<
  typeof EavDataAttributeGroupExtensionInterfaceSchema
>

export const EavDataAttributeGroupInterfaceSchema = z
  .object({
    attribute_group_id: z.string().meta({ description: 'Id' }).exactOptional(),
    attribute_group_name: z.string().meta({ description: 'Name' }).exactOptional(),
    attribute_set_id: z.int().meta({ description: 'Attribute set id' }).exactOptional(),
    extension_attributes: EavDataAttributeGroupExtensionInterfaceSchema.exactOptional(),
  })
  .meta({ description: 'Interface AttributeGroupInterface' })

export type EavDataAttributeGroupInterface = z.infer<typeof EavDataAttributeGroupInterfaceSchema>

export const EavDataAttributeGroupSearchResultsInterfaceSchema = z
  .object({
    items: z
      .array(EavDataAttributeGroupInterfaceSchema)
      .meta({ description: 'Attribute sets list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface AttributeGroupSearchResultsInterface' })

export type EavDataAttributeGroupSearchResultsInterface = z.infer<
  typeof EavDataAttributeGroupSearchResultsInterfaceSchema
>

export const EavDataAttributeSetExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeSetInterface',
  })

export type EavDataAttributeSetExtensionInterface = z.infer<
  typeof EavDataAttributeSetExtensionInterfaceSchema
>

export const EavDataAttributeSetInterfaceSchema = z
  .object({
    attribute_set_id: z.int().meta({ description: 'Attribute set ID' }).exactOptional(),
    attribute_set_name: z.string().meta({ description: 'Attribute set name' }),
    entity_type_id: z.int().meta({ description: 'Attribute set entity type id' }).exactOptional(),
    extension_attributes: EavDataAttributeSetExtensionInterfaceSchema.exactOptional(),
    sort_order: z.int().meta({ description: 'Attribute set sort order index' }),
  })
  .meta({ description: 'Interface AttributeSetInterface' })

export type EavDataAttributeSetInterface = z.infer<typeof EavDataAttributeSetInterfaceSchema>

export const EavDataAttributeSetSearchResultsInterfaceSchema = z
  .object({
    items: z
      .array(EavDataAttributeSetInterfaceSchema)
      .meta({ description: 'Attribute sets list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface AttributeSetSearchResultsInterface' })

export type EavDataAttributeSetSearchResultsInterface = z.infer<
  typeof EavDataAttributeSetSearchResultsInterfaceSchema
>

export const ErrorParametersItemSchema = z
  .object({
    fieldName: z.string().meta({ description: 'Missing or invalid field name' }).exactOptional(),
    fieldValue: z.string().meta({ description: 'Incorrect field value' }).exactOptional(),
    resources: z.string().meta({ description: 'ACL resource' }).exactOptional(),
  })
  .meta({ description: 'Error parameters item' })

export type ErrorParametersItem = z.infer<typeof ErrorParametersItemSchema>

export const ErrorParametersSchema = z
  .array(ErrorParametersItemSchema)
  .meta({ description: 'Error parameters list' })

export type ErrorParameters = z.infer<typeof ErrorParametersSchema>

export const ErrorErrorsItemSchema = z
  .object({
    message: z.string().meta({ description: 'Error message' }).exactOptional(),
    parameters: ErrorParametersSchema.exactOptional(),
  })
  .meta({ description: 'Error details' })

export type ErrorErrorsItem = z.infer<typeof ErrorErrorsItemSchema>

export const ErrorErrorsSchema = z.array(ErrorErrorsItemSchema).meta({ description: 'Errors list' })

export type ErrorErrors = z.infer<typeof ErrorErrorsSchema>

export const ErrorResponseSchema = z.object({
  code: z.int().meta({ description: 'Error code' }).exactOptional(),
  errors: ErrorErrorsSchema.exactOptional(),
  message: z.string().meta({ description: 'Error message' }),
  parameters: ErrorParametersSchema.exactOptional(),
  trace: z.string().meta({ description: 'Stack trace' }).exactOptional(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const FrameworkMetadataObjectInterfaceSchema = z
  .object({ attribute_code: z.string().meta({ description: 'Code of the attribute.' }) })
  .meta({ description: 'Provides metadata about an attribute.' })

export type FrameworkMetadataObjectInterface = z.infer<
  typeof FrameworkMetadataObjectInterfaceSchema
>

export const FrameworkSearchAggregationValueInterfaceSchema = z
  .object({
    metrics: z.array(z.string()).meta({ description: 'Metrics' }),
    value: z.string().meta({ description: 'Aggregation' }),
  })
  .meta({ description: 'Interface \\Magento\\Framework\\Api\\Search\\AggregationValueInterface' })

export type FrameworkSearchAggregationValueInterface = z.infer<
  typeof FrameworkSearchAggregationValueInterfaceSchema
>

export const FrameworkSearchBucketInterfaceSchema = z
  .object({
    name: z.string().meta({ description: 'Field name' }),
    values: z
      .array(FrameworkSearchAggregationValueInterfaceSchema)
      .meta({ description: 'Field values' }),
  })
  .meta({ description: 'Facet Bucket' })

export type FrameworkSearchBucketInterface = z.infer<typeof FrameworkSearchBucketInterfaceSchema>

export const FrameworkSearchAggregationInterfaceSchema = z
  .object({
    bucket_names: z.array(z.string()).meta({ description: 'Document field names' }),
    buckets: z
      .array(FrameworkSearchBucketInterfaceSchema)
      .meta({ description: 'All Document fields' }),
  })
  .meta({ description: 'Faceted data' })

export type FrameworkSearchAggregationInterface = z.infer<
  typeof FrameworkSearchAggregationInterfaceSchema
>

export const FrameworkSearchDocumentInterfaceSchema = z
  .object({
    custom_attributes: z
      .array(FrameworkAttributeInterfaceSchema)
      .meta({ description: 'Custom attributes values.' })
      .exactOptional(),
    id: z.int(),
  })
  .meta({ description: 'Interface \\Magento\\Framework\\Api\\Search\\DocumentInterface' })

export type FrameworkSearchDocumentInterface = z.infer<
  typeof FrameworkSearchDocumentInterfaceSchema
>

export const FrameworkSearchSearchCriteriaInterfaceSchema = z
  .object({
    current_page: z.int().meta({ description: 'Current page.' }).exactOptional(),
    filter_groups: z
      .array(FrameworkSearchFilterGroupSchema)
      .meta({ description: 'A list of filter groups.' }),
    page_size: z.int().meta({ description: 'Page size.' }).exactOptional(),
    request_name: z.string(),
    sort_orders: z
      .array(FrameworkSortOrderSchema)
      .meta({ description: 'Sort order.' })
      .exactOptional(),
  })
  .meta({ description: 'Interface SearchCriteriaInterface' })

export type FrameworkSearchSearchCriteriaInterface = z.infer<
  typeof FrameworkSearchSearchCriteriaInterfaceSchema
>

export const FrameworkSearchSearchResultInterfaceSchema = z
  .object({
    aggregations: FrameworkSearchAggregationInterfaceSchema,
    items: z.array(FrameworkSearchDocumentInterfaceSchema),
    search_criteria: FrameworkSearchSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface SearchResultInterface' })

export type FrameworkSearchSearchResultInterface = z.infer<
  typeof FrameworkSearchSearchResultInterfaceSchema
>

export const GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\GiftCardAccount\\Api\\Data\\GiftCardAccountInterface',
  })

export type GiftCardAccountDataGiftCardAccountExtensionInterface = z.infer<
  typeof GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema
>

export const GiftCardAccountDataGiftCardAccountInterfaceSchema = z
  .object({
    base_gift_cards_amount: z.number().meta({ description: 'Cards amount in base currency' }),
    base_gift_cards_amount_used: z
      .number()
      .meta({ description: 'Cards amount used in base currency' }),
    extension_attributes:
      GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema.exactOptional(),
    gift_cards: z.array(z.string()).meta({ description: 'Cards codes' }),
    gift_cards_amount: z.number().meta({ description: 'Cards amount in quote currency' }),
    gift_cards_amount_used: z.number().meta({ description: 'Cards amount used in quote currency' }),
  })
  .meta({ description: 'Gift Card Account data' })

export type GiftCardAccountDataGiftCardAccountInterface = z.infer<
  typeof GiftCardAccountDataGiftCardAccountInterfaceSchema
>

export const GiftCardAccountDataGiftCardInterfaceSchema = z
  .object({
    amount: z.number().meta({ description: 'Amount' }),
    base_amount: z.number().meta({ description: 'Base Amount' }),
    code: z.string().meta({ description: 'Code' }),
    id: z.int().meta({ description: 'Id' }),
  })
  .meta({ description: 'Gift Card data' })

export type GiftCardAccountDataGiftCardInterface = z.infer<
  typeof GiftCardAccountDataGiftCardInterfaceSchema
>

export const GiftMessageDataMessageExtensionInterfaceSchema = z
  .object({
    entity_id: z.string().exactOptional(),
    entity_type: z.string().exactOptional(),
    wrapping_add_printed_card: z.boolean().exactOptional(),
    wrapping_allow_gift_receipt: z.boolean().exactOptional(),
    wrapping_id: z.int().exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\GiftMessage\\Api\\Data\\MessageInterface',
  })

export type GiftMessageDataMessageExtensionInterface = z.infer<
  typeof GiftMessageDataMessageExtensionInterfaceSchema
>

export const GiftMessageDataMessageInterfaceSchema = z
  .object({
    customer_id: z.int().meta({ description: 'Customer ID. Otherwise, null.' }).exactOptional(),
    extension_attributes: GiftMessageDataMessageExtensionInterfaceSchema.exactOptional(),
    gift_message_id: z
      .int()
      .meta({ description: 'Gift message ID. Otherwise, null.' })
      .exactOptional(),
    message: z.string().meta({ description: 'Message text.' }),
    recipient: z.string().meta({ description: 'Recipient name.' }),
    sender: z.string().meta({ description: 'Sender name.' }),
  })
  .meta({ description: 'Interface MessageInterface' })

export type GiftMessageDataMessageInterface = z.infer<typeof GiftMessageDataMessageInterfaceSchema>

export const GiftWrappingDataWrappingExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\GiftWrapping\\Api\\Data\\WrappingInterface',
  })

export type GiftWrappingDataWrappingExtensionInterface = z.infer<
  typeof GiftWrappingDataWrappingExtensionInterfaceSchema
>

export const GiftWrappingDataWrappingInterfaceSchema = z
  .object({
    base_currency_code: z.string().exactOptional(),
    base_price: z.number(),
    design: z.string(),
    extension_attributes: GiftWrappingDataWrappingExtensionInterfaceSchema.exactOptional(),
    image_base64_content: z.string().exactOptional(),
    image_name: z.string().exactOptional(),
    image_url: z.string().meta({ description: 'Wrapping image URL.' }).exactOptional(),
    status: z.int(),
    website_ids: z.array(z.int()).exactOptional(),
    wrapping_id: z.int().exactOptional(),
  })
  .meta({ description: 'Interface WrappingInterface' })

export type GiftWrappingDataWrappingInterface = z.infer<
  typeof GiftWrappingDataWrappingInterfaceSchema
>

export const GiftWrappingDataWrappingSearchResultsInterfaceSchema = z
  .object({
    items: z.array(GiftWrappingDataWrappingInterfaceSchema).meta({ description: 'Items' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface WrappingSearchResultsInterface' })

export type GiftWrappingDataWrappingSearchResultsInterface = z.infer<
  typeof GiftWrappingDataWrappingSearchResultsInterfaceSchema
>

export const NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\AttachmentContentInterface',
  })

export type NegotiableQuoteDataAttachmentContentExtensionInterface = z.infer<
  typeof NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema
>

export const NegotiableQuoteDataAttachmentContentInterfaceSchema = z
  .object({
    base64_encoded_data: z.string().meta({ description: 'Media data (base64 encoded content).' }),
    extension_attributes:
      NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema.exactOptional(),
    name: z.string().meta({ description: 'File name.' }),
    type: z.string().meta({ description: 'MIME type.' }),
  })
  .meta({ description: 'Attachment files content interface.' })

export type NegotiableQuoteDataAttachmentContentInterface = z.infer<
  typeof NegotiableQuoteDataAttachmentContentInterfaceSchema
>

export const NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentAttachmentInterface',
  })

export type NegotiableQuoteDataCommentAttachmentExtensionInterface = z.infer<
  typeof NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema
>

export const NegotiableQuoteDataCommentAttachmentInterfaceSchema = z
  .object({
    attachment_id: z.int().meta({ description: 'Attachment ID.' }),
    comment_id: z.int().meta({ description: 'Comment ID.' }),
    extension_attributes:
      NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema.exactOptional(),
    file_name: z.string().meta({ description: 'File name.' }),
    file_path: z.string().meta({ description: 'File path.' }),
    file_type: z.string().meta({ description: 'File type.' }),
  })
  .meta({ description: 'Interface for quote comment attachment.' })

export type NegotiableQuoteDataCommentAttachmentInterface = z.infer<
  typeof NegotiableQuoteDataCommentAttachmentInterfaceSchema
>

export const NegotiableQuoteDataCommentExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentInterface',
  })

export type NegotiableQuoteDataCommentExtensionInterface = z.infer<
  typeof NegotiableQuoteDataCommentExtensionInterfaceSchema
>

export const NegotiableQuoteDataCommentInterfaceSchema = z
  .object({
    attachments: z
      .array(NegotiableQuoteDataCommentAttachmentInterfaceSchema)
      .meta({ description: 'Existing attachments.' }),
    comment: z.string().meta({ description: 'Comment.' }),
    created_at: z.string().meta({ description: 'Comment created at.' }),
    creator_id: z.int().meta({ description: 'Comment creator ID.' }),
    creator_type: z.int().meta({ description: 'The comment creator type.' }),
    entity_id: z.int().meta({ description: 'Comment ID.' }),
    extension_attributes: NegotiableQuoteDataCommentExtensionInterfaceSchema.exactOptional(),
    is_decline: z.int().meta({ description: 'Is quote was declined by seller.' }),
    is_draft: z.int().meta({ description: 'Is quote draft flag.' }),
    parent_id: z.int().meta({ description: 'Negotiable quote ID, that this comment belongs to.' }),
  })
  .meta({ description: 'Interface CommentInterface' })

export type NegotiableQuoteDataCommentInterface = z.infer<
  typeof NegotiableQuoteDataCommentInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteInterface',
  })

export type NegotiableQuoteDataNegotiableQuoteExtensionInterface = z.infer<
  typeof NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteInterfaceSchema = z
  .object({
    applied_rule_ids: z.string().meta({ description: 'Quote rules.' }),
    base_negotiated_total_price: z
      .number()
      .meta({ description: 'Quote negotiated total price in base currency.' })
      .exactOptional(),
    base_original_total_price: z
      .number()
      .meta({ description: 'Quote original total price in base currency.' })
      .exactOptional(),
    creator_id: z.int().meta({ description: 'Quote creator id.' }),
    creator_type: z.int().meta({ description: 'Quote creator type.' }),
    deleted_sku: z.string().meta({ description: 'Deleted products sku.' }),
    email_notification_status: z.int().meta({ description: 'Email notification status.' }),
    expiration_period: z.string().meta({ description: 'Expiration period.' }),
    extension_attributes:
      NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema.exactOptional(),
    has_unconfirmed_changes: z.boolean().meta({ description: 'Has unconfirmed changes.' }),
    is_address_draft: z.boolean().meta({ description: 'Is address draft.' }),
    is_customer_price_changed: z.boolean().meta({ description: 'Customer price changes.' }),
    is_regular_quote: z.boolean().meta({ description: 'Is regular quote.' }),
    is_shipping_tax_changed: z.boolean().meta({ description: 'Shipping tax changes.' }),
    negotiated_price_type: z.int().meta({ description: 'Negotiated price type.' }),
    negotiated_price_value: z.number().meta({ description: 'Negotiated price value.' }),
    negotiated_total_price: z
      .number()
      .meta({ description: 'Quote negotiated total price.' })
      .exactOptional(),
    notifications: z.int().meta({ description: 'Quote notifications.' }),
    original_total_price: z
      .number()
      .meta({ description: 'Quote original total price.' })
      .exactOptional(),
    quote_id: z.int().meta({ description: 'Negotiable quote ID.' }),
    quote_name: z.string().meta({ description: 'Negotiable quote name.' }),
    shipping_price: z.number().meta({ description: 'Proposed shipping price.' }),
    status: z.string().meta({ description: 'Negotiable quote status.' }),
  })
  .meta({ description: 'Interface NegotiableQuoteInterface' })

export type NegotiableQuoteDataNegotiableQuoteInterface = z.infer<
  typeof NegotiableQuoteDataNegotiableQuoteInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemInterface',
  })

export type NegotiableQuoteDataNegotiableQuoteItemExtensionInterface = z.infer<
  typeof NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema = z
  .object({
    extension_attributes:
      NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema.exactOptional(),
    item_id: z.int().meta({ description: 'Quote item id' }),
    original_discount_amount: z
      .number()
      .meta({ description: 'Quote item original discount amount' }),
    original_price: z.number().meta({ description: 'Quote item original price' }),
    original_tax_amount: z.number().meta({ description: 'Quote item original tax amount' }),
  })
  .meta({ description: 'Interface CompanyQuoteConfigInterface' })

export type NegotiableQuoteDataNegotiableQuoteItemInterface = z.infer<
  typeof NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema
>

export const PaymentDataPaymentAdditionalInfoInterfaceSchema = z
  .object({
    key: z.string().meta({ description: 'Object key' }),
    value: z.string().meta({ description: 'Object value' }),
  })
  .meta({ description: 'Payment additional info interface.' })

export type PaymentDataPaymentAdditionalInfoInterface = z.infer<
  typeof PaymentDataPaymentAdditionalInfoInterfaceSchema
>

export const QuoteDataShippingAssignmentExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingAssignmentInterface',
  })

export type QuoteDataShippingAssignmentExtensionInterface = z.infer<
  typeof QuoteDataShippingAssignmentExtensionInterfaceSchema
>

export const QuoteDataCartItemExtensionInterfaceSchema = z
  .object({
    negotiable_quote_item: NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema.exactOptional(),
  })
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartItemInterface',
  })

export type QuoteDataCartItemExtensionInterface = z.infer<
  typeof QuoteDataCartItemExtensionInterfaceSchema
>

export const QuoteDataProductOptionExtensionInterfaceSchema = z
  .object({
    bundle_options: z.array(BundleDataBundleOptionInterfaceSchema).exactOptional(),
    configurable_item_options: z
      .array(ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema)
      .exactOptional(),
    custom_options: z.array(CatalogDataCustomOptionInterfaceSchema).exactOptional(),
    downloadable_option: DownloadableDataDownloadableOptionInterfaceSchema.exactOptional(),
    giftcard_item_option: GiftCardDataGiftCardOptionInterfaceSchema.exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ProductOptionInterface',
  })

export type QuoteDataProductOptionExtensionInterface = z.infer<
  typeof QuoteDataProductOptionExtensionInterfaceSchema
>

export const QuoteDataProductOptionInterfaceSchema = z
  .object({ extension_attributes: QuoteDataProductOptionExtensionInterfaceSchema.exactOptional() })
  .meta({ description: 'Product option interface' })

export type QuoteDataProductOptionInterface = z.infer<typeof QuoteDataProductOptionInterfaceSchema>

export const QuoteDataCartItemInterfaceSchema = z
  .object({
    extension_attributes: QuoteDataCartItemExtensionInterfaceSchema.exactOptional(),
    item_id: z.int().meta({ description: 'Item ID. Otherwise, null.' }).exactOptional(),
    name: z.string().meta({ description: 'Product name. Otherwise, null.' }).exactOptional(),
    price: z.number().meta({ description: 'Product price. Otherwise, null.' }).exactOptional(),
    product_option: QuoteDataProductOptionInterfaceSchema.exactOptional(),
    product_type: z
      .string()
      .meta({ description: 'Product type. Otherwise, null.' })
      .exactOptional(),
    qty: z.number().meta({ description: 'Product quantity.' }),
    quote_id: z.string().meta({ description: 'Quote id.' }),
    sku: z.string().meta({ description: 'Product SKU. Otherwise, null.' }).exactOptional(),
  })
  .meta({ description: 'Interface CartItemInterface' })

export type QuoteDataCartItemInterface = z.infer<typeof QuoteDataCartItemInterfaceSchema>

export const QuoteDataShippingExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingInterface',
  })

export type QuoteDataShippingExtensionInterface = z.infer<
  typeof QuoteDataShippingExtensionInterfaceSchema
>

export const QuoteDataShippingInterfaceSchema = z
  .object({
    address: QuoteDataAddressInterfaceSchema,
    extension_attributes: QuoteDataShippingExtensionInterfaceSchema.exactOptional(),
    method: z.string().meta({ description: 'Shipping method' }),
  })
  .meta({ description: 'Interface ShippingInterface' })

export type QuoteDataShippingInterface = z.infer<typeof QuoteDataShippingInterfaceSchema>

export const QuoteDataShippingAssignmentInterfaceSchema = z
  .object({
    extension_attributes: QuoteDataShippingAssignmentExtensionInterfaceSchema.exactOptional(),
    items: z.array(QuoteDataCartItemInterfaceSchema),
    shipping: QuoteDataShippingInterfaceSchema,
  })
  .meta({ description: 'Interface ShippingAssignmentInterface' })

export type QuoteDataShippingAssignmentInterface = z.infer<
  typeof QuoteDataShippingAssignmentInterfaceSchema
>

export const QuoteDataCartExtensionInterfaceSchema = z
  .object({
    amazon_order_reference_id: z.string().exactOptional(),
    negotiable_quote: NegotiableQuoteDataNegotiableQuoteInterfaceSchema.exactOptional(),
    shipping_assignments: z.array(QuoteDataShippingAssignmentInterfaceSchema).exactOptional(),
  })
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartInterface',
  })

export type QuoteDataCartExtensionInterface = z.infer<typeof QuoteDataCartExtensionInterfaceSchema>

export const QuoteDataCurrencyExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CurrencyInterface',
  })

export type QuoteDataCurrencyExtensionInterface = z.infer<
  typeof QuoteDataCurrencyExtensionInterfaceSchema
>

export const QuoteDataCurrencyInterfaceSchema = z
  .object({
    base_currency_code: z.string().meta({ description: 'Base currency code' }).exactOptional(),
    base_to_global_rate: z
      .number()
      .meta({ description: 'Base currency to global currency rate' })
      .exactOptional(),
    base_to_quote_rate: z
      .number()
      .meta({ description: 'Base currency to quote currency rate' })
      .exactOptional(),
    extension_attributes: QuoteDataCurrencyExtensionInterfaceSchema.exactOptional(),
    global_currency_code: z.string().meta({ description: 'Global currency code' }).exactOptional(),
    quote_currency_code: z.string().meta({ description: 'Quote currency code' }).exactOptional(),
    store_currency_code: z.string().meta({ description: 'Store currency code' }).exactOptional(),
    store_to_base_rate: z
      .number()
      .meta({ description: 'Store currency to base currency rate' })
      .exactOptional(),
    store_to_quote_rate: z
      .number()
      .meta({ description: 'Store currency to quote currency rate' })
      .exactOptional(),
  })
  .meta({ description: 'Interface CurrencyInterface' })

export type QuoteDataCurrencyInterface = z.infer<typeof QuoteDataCurrencyInterfaceSchema>

export const QuoteDataCartInterfaceSchema = z
  .object({
    billing_address: QuoteDataAddressInterfaceSchema.exactOptional(),
    converted_at: z
      .string()
      .meta({ description: 'Cart conversion date and time. Otherwise, null.' })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'Cart creation date and time. Otherwise, null.' })
      .exactOptional(),
    currency: QuoteDataCurrencyInterfaceSchema.exactOptional(),
    customer: CustomerDataCustomerInterfaceSchema,
    customer_is_guest: z
      .boolean()
      .meta({ description: 'For guest customers, false for logged in customers' })
      .exactOptional(),
    customer_note: z.string().meta({ description: 'Notice text' }).exactOptional(),
    customer_note_notify: z
      .boolean()
      .meta({ description: 'Customer notification flag' })
      .exactOptional(),
    customer_tax_class_id: z.int().meta({ description: 'Customer tax class ID.' }).exactOptional(),
    extension_attributes: QuoteDataCartExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'Cart/quote ID.' }),
    is_active: z
      .boolean()
      .meta({ description: 'Active status flag value. Otherwise, null.' })
      .exactOptional(),
    is_virtual: z
      .boolean()
      .meta({ description: 'Virtual flag value. Otherwise, null.' })
      .exactOptional(),
    items: z
      .array(QuoteDataCartItemInterfaceSchema)
      .meta({ description: 'Array of items. Otherwise, null.' })
      .exactOptional(),
    items_count: z
      .int()
      .meta({ description: 'Number of different items or products in the cart. Otherwise, null.' })
      .exactOptional(),
    items_qty: z
      .number()
      .meta({ description: 'Total quantity of all cart items. Otherwise, null.' })
      .exactOptional(),
    orig_order_id: z
      .int()
      .meta({ description: 'Original order ID. Otherwise, null.' })
      .exactOptional(),
    reserved_order_id: z
      .string()
      .meta({ description: 'Reserved order ID. Otherwise, null.' })
      .exactOptional(),
    store_id: z.int().meta({ description: 'Store identifier' }),
    updated_at: z
      .string()
      .meta({ description: 'Cart last update date and time. Otherwise, null.' })
      .exactOptional(),
  })
  .meta({ description: 'Interface CartInterface' })

export type QuoteDataCartInterface = z.infer<typeof QuoteDataCartInterfaceSchema>

export const QuoteDataCartSearchResultsInterfaceSchema = z
  .object({
    items: z.array(QuoteDataCartInterfaceSchema).meta({ description: 'Carts list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface CartSearchResultsInterface' })

export type QuoteDataCartSearchResultsInterface = z.infer<
  typeof QuoteDataCartSearchResultsInterfaceSchema
>

export const QuoteDataPaymentExtensionInterfaceSchema = z
  .object({ agreement_ids: z.array(z.string()).exactOptional() })
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\PaymentInterface',
  })

export type QuoteDataPaymentExtensionInterface = z.infer<
  typeof QuoteDataPaymentExtensionInterfaceSchema
>

export const QuoteDataPaymentInterfaceSchema = z
  .object({
    additional_data: z
      .array(z.string())
      .meta({ description: 'Payment additional details' })
      .exactOptional(),
    extension_attributes: QuoteDataPaymentExtensionInterfaceSchema.exactOptional(),
    method: z.string().meta({ description: 'Payment method code' }),
    po_number: z.string().meta({ description: 'Purchase order number' }).exactOptional(),
  })
  .meta({ description: 'Interface PaymentInterface' })

export type QuoteDataPaymentInterface = z.infer<typeof QuoteDataPaymentInterfaceSchema>

export const QuoteDataShippingMethodExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingMethodInterface',
  })

export type QuoteDataShippingMethodExtensionInterface = z.infer<
  typeof QuoteDataShippingMethodExtensionInterfaceSchema
>

export const QuoteDataShippingMethodInterfaceSchema = z
  .object({
    amount: z.number().meta({ description: 'Shipping amount in store currency.' }),
    available: z
      .boolean()
      .meta({ description: 'The value of the availability flag for the current shipping method.' }),
    base_amount: z.number().meta({ description: 'Shipping amount in base currency.' }),
    carrier_code: z.string().meta({ description: 'Shipping carrier code.' }),
    carrier_title: z
      .string()
      .meta({ description: 'Shipping carrier title. Otherwise, null.' })
      .exactOptional(),
    error_message: z.string().meta({ description: 'Shipping Error message.' }),
    extension_attributes: QuoteDataShippingMethodExtensionInterfaceSchema.exactOptional(),
    method_code: z.string().meta({ description: 'Shipping method code.' }),
    method_title: z
      .string()
      .meta({ description: 'Shipping method title. Otherwise, null.' })
      .exactOptional(),
    price_excl_tax: z.number().meta({ description: 'Shipping price excl tax.' }),
    price_incl_tax: z.number().meta({ description: 'Shipping price incl tax.' }),
  })
  .meta({ description: 'Interface ShippingMethodInterface' })

export type QuoteDataShippingMethodInterface = z.infer<
  typeof QuoteDataShippingMethodInterfaceSchema
>

export const QuoteDataTotalsAdditionalDataExtensionInterfaceSchema = z
  .object({ gift_messages: z.array(GiftMessageDataMessageInterfaceSchema).exactOptional() })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsAdditionalDataInterface',
  })

export type QuoteDataTotalsAdditionalDataExtensionInterface = z.infer<
  typeof QuoteDataTotalsAdditionalDataExtensionInterfaceSchema
>

export const QuoteDataTotalsAdditionalDataInterfaceSchema = z
  .object({
    custom_attributes: z
      .array(FrameworkAttributeInterfaceSchema)
      .meta({ description: 'Custom attributes values.' })
      .exactOptional(),
    extension_attributes: QuoteDataTotalsAdditionalDataExtensionInterfaceSchema.exactOptional(),
  })
  .meta({ description: 'Additional data for totals collection.' })

export type QuoteDataTotalsAdditionalDataInterface = z.infer<
  typeof QuoteDataTotalsAdditionalDataInterfaceSchema
>

export const RequisitionListDataRequisitionListExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListInterface',
  })

export type RequisitionListDataRequisitionListExtensionInterface = z.infer<
  typeof RequisitionListDataRequisitionListExtensionInterfaceSchema
>

export const RequisitionListDataRequisitionListItemExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListItemInterface',
  })

export type RequisitionListDataRequisitionListItemExtensionInterface = z.infer<
  typeof RequisitionListDataRequisitionListItemExtensionInterfaceSchema
>

export const RequisitionListDataRequisitionListItemInterfaceSchema = z
  .object({
    added_at: z.string().meta({ description: 'Added_at value.' }),
    extension_attributes:
      RequisitionListDataRequisitionListItemExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'Requisition List ID.' }),
    options: z.array(z.string()).meta({ description: 'Requisition list item options.' }),
    qty: z.number().meta({ description: 'Product Qty.' }),
    requisition_list_id: z.int().meta({ description: 'Requisition List ID.' }),
    sku: z.string().meta({ description: 'Product SKU.' }),
    store_id: z.int().meta({ description: 'Store ID.' }),
  })
  .meta({ description: 'Interface RequisitionListItemInterface' })

export type RequisitionListDataRequisitionListItemInterface = z.infer<
  typeof RequisitionListDataRequisitionListItemInterfaceSchema
>

export const RequisitionListDataRequisitionListInterfaceSchema = z
  .object({
    customer_id: z.int().meta({ description: 'Customer ID' }),
    description: z.string().meta({ description: 'Requisition List Description' }),
    extension_attributes:
      RequisitionListDataRequisitionListExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'Requisition List ID' }),
    items: z
      .array(RequisitionListDataRequisitionListItemInterfaceSchema)
      .meta({ description: 'Requisition List Items' }),
    name: z.string().meta({ description: 'Requisition List Name' }),
    updated_at: z.string().meta({ description: 'Requisition List Update Time' }),
  })
  .meta({ description: 'Interface RequisitionListInterface' })

export type RequisitionListDataRequisitionListInterface = z.infer<
  typeof RequisitionListDataRequisitionListInterfaceSchema
>

export const RmaDataCommentExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\CommentInterface',
  })

export type RmaDataCommentExtensionInterface = z.infer<
  typeof RmaDataCommentExtensionInterfaceSchema
>

export const RmaDataCommentInterfaceSchema = z
  .object({
    admin: z.boolean().meta({ description: 'Is_admin' }),
    comment: z.string().meta({ description: 'Comment' }),
    created_at: z.string().meta({ description: 'Created_at' }),
    custom_attributes: z
      .array(FrameworkAttributeInterfaceSchema)
      .meta({ description: 'Custom attributes values.' })
      .exactOptional(),
    customer_notified: z.boolean().meta({ description: 'Is_customer_notified' }),
    entity_id: z.int().meta({ description: 'Entity_id' }),
    extension_attributes: RmaDataCommentExtensionInterfaceSchema.exactOptional(),
    rma_entity_id: z.int().meta({ description: 'Rma Id' }),
    status: z.string().meta({ description: 'Status' }),
    visible_on_front: z.boolean().meta({ description: 'Is_visible_on_front' }),
  })
  .meta({ description: 'Interface CommentInterface' })

export type RmaDataCommentInterface = z.infer<typeof RmaDataCommentInterfaceSchema>

export const RmaDataCommentSearchResultInterfaceSchema = z
  .object({
    items: z.array(RmaDataCommentInterfaceSchema).meta({ description: 'Rma Status History list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface CommentSearchResultInterface' })

export type RmaDataCommentSearchResultInterface = z.infer<
  typeof RmaDataCommentSearchResultInterfaceSchema
>

export const RmaDataItemExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\ItemInterface',
  })

export type RmaDataItemExtensionInterface = z.infer<typeof RmaDataItemExtensionInterfaceSchema>

export const RmaDataItemInterfaceSchema = z
  .object({
    condition: z.string().meta({ description: 'Condition' }),
    entity_id: z.int().meta({ description: 'Id' }),
    extension_attributes: RmaDataItemExtensionInterfaceSchema.exactOptional(),
    order_item_id: z.int().meta({ description: 'Order_item_id' }),
    qty_approved: z.int().meta({ description: 'Qty_approved' }),
    qty_authorized: z.int().meta({ description: 'Qty_authorized' }),
    qty_requested: z.int().meta({ description: 'Qty_requested' }),
    qty_returned: z.int().meta({ description: 'Qty_returned' }),
    reason: z.string().meta({ description: 'Reason' }),
    resolution: z.string().meta({ description: 'Resolution' }),
    rma_entity_id: z.int().meta({ description: 'RMA id' }),
    status: z.string().meta({ description: 'Status' }),
  })
  .meta({ description: 'Interface CategoryInterface' })

export type RmaDataItemInterface = z.infer<typeof RmaDataItemInterfaceSchema>

export const RmaDataRmaExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\RmaInterface',
  })

export type RmaDataRmaExtensionInterface = z.infer<typeof RmaDataRmaExtensionInterfaceSchema>

export const RmaDataTrackExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\TrackInterface',
  })

export type RmaDataTrackExtensionInterface = z.infer<typeof RmaDataTrackExtensionInterfaceSchema>

export const RmaDataTrackInterfaceSchema = z
  .object({
    carrier_code: z.string().meta({ description: 'Carrier code' }),
    carrier_title: z.string().meta({ description: 'Carrier title' }),
    entity_id: z.int().meta({ description: 'Entity id' }),
    extension_attributes: RmaDataTrackExtensionInterfaceSchema.exactOptional(),
    rma_entity_id: z.int().meta({ description: 'Rma entity id' }),
    track_number: z.string().meta({ description: 'Track number' }),
  })
  .meta({ description: 'Interface TrackInterface' })

export type RmaDataTrackInterface = z.infer<typeof RmaDataTrackInterfaceSchema>

export const RmaDataRmaInterfaceSchema = z
  .object({
    comments: z.array(RmaDataCommentInterfaceSchema).meta({ description: 'Comments list' }),
    custom_attributes: z
      .array(FrameworkAttributeInterfaceSchema)
      .meta({ description: 'Custom attributes values.' })
      .exactOptional(),
    customer_custom_email: z.string().meta({ description: 'Customer_custom_email' }),
    customer_id: z.int().meta({ description: 'Customer_id' }),
    date_requested: z.string().meta({ description: 'Date_requested' }),
    entity_id: z.int().meta({ description: 'Entity_id' }),
    extension_attributes: RmaDataRmaExtensionInterfaceSchema.exactOptional(),
    increment_id: z.string().meta({ description: 'Entity_id' }),
    items: z.array(RmaDataItemInterfaceSchema).meta({ description: 'Items' }),
    order_id: z.int().meta({ description: 'Order_id' }),
    order_increment_id: z.string().meta({ description: 'Order_increment_id' }),
    status: z.string().meta({ description: 'Status' }),
    store_id: z.int().meta({ description: 'Store_id' }),
    tracks: z.array(RmaDataTrackInterfaceSchema).meta({ description: 'Tracks list' }),
  })
  .meta({ description: 'Interface RmaInterface' })

export type RmaDataRmaInterface = z.infer<typeof RmaDataRmaInterfaceSchema>

export const RmaDataRmaSearchResultInterfaceSchema = z
  .object({
    items: z.array(RmaDataRmaInterfaceSchema).meta({ description: 'Rma list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface RmaSearchResultInterface' })

export type RmaDataRmaSearchResultInterface = z.infer<typeof RmaDataRmaSearchResultInterfaceSchema>

export const RmaDataTrackSearchResultInterfaceSchema = z
  .object({
    items: z.array(RmaDataTrackInterfaceSchema).meta({ description: 'Rma list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface TrackSearchResultInterface' })

export type RmaDataTrackSearchResultInterface = z.infer<
  typeof RmaDataTrackSearchResultInterfaceSchema
>

export const SalesDataCreditmemoCommentCreationExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentCreationInterface',
  })

export type SalesDataCreditmemoCommentCreationExtensionInterface = z.infer<
  typeof SalesDataCreditmemoCommentCreationExtensionInterfaceSchema
>

export const SalesDataCreditmemoCommentCreationInterfaceSchema = z
  .object({
    comment: z.string().meta({ description: 'Comment.' }),
    extension_attributes:
      SalesDataCreditmemoCommentCreationExtensionInterfaceSchema.exactOptional(),
    is_visible_on_front: z.int().meta({ description: 'Is-visible-on-storefront flag value.' }),
  })
  .meta({ description: 'Interface CreditmemoCommentCreationInterface' })

export type SalesDataCreditmemoCommentCreationInterface = z.infer<
  typeof SalesDataCreditmemoCommentCreationInterfaceSchema
>

export const SalesDataCreditmemoCommentExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentInterface',
  })

export type SalesDataCreditmemoCommentExtensionInterface = z.infer<
  typeof SalesDataCreditmemoCommentExtensionInterfaceSchema
>

export const SalesDataCreditmemoCommentInterfaceSchema = z
  .object({
    comment: z.string().meta({ description: 'Comment.' }),
    created_at: z.string().meta({ description: 'Created-at timestamp.' }).exactOptional(),
    entity_id: z.int().meta({ description: 'Credit memo ID.' }).exactOptional(),
    extension_attributes: SalesDataCreditmemoCommentExtensionInterfaceSchema.exactOptional(),
    is_customer_notified: z.int().meta({ description: 'Is-customer-notified flag value.' }),
    is_visible_on_front: z.int().meta({ description: 'Is-visible-on-storefront flag value.' }),
    parent_id: z.int().meta({ description: 'Parent ID.' }),
  })
  .meta({
    description:
      'Credit memo comment interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo usually includes comments that detail why the credit memo amount was credited to the customer.',
  })

export type SalesDataCreditmemoCommentInterface = z.infer<
  typeof SalesDataCreditmemoCommentInterfaceSchema
>

export const SalesDataCreditmemoCommentSearchResultInterfaceSchema = z
  .object({
    items: z
      .array(SalesDataCreditmemoCommentInterfaceSchema)
      .meta({ description: 'Array of collection items.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({
    description:
      'Credit memo comment search result interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo usually includes comments that detail why the credit memo amount was credited to the customer.',
  })

export type SalesDataCreditmemoCommentSearchResultInterface = z.infer<
  typeof SalesDataCreditmemoCommentSearchResultInterfaceSchema
>

export const SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema = z
  .object({ return_to_stock_items: z.array(z.int()).exactOptional() })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCreationArgumentsInterface',
  })

export type SalesDataCreditmemoCreationArgumentsExtensionInterface = z.infer<
  typeof SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataCreditmemoCreationArgumentsInterfaceSchema = z
  .object({
    adjustment_negative: z
      .number()
      .meta({ description: 'Credit memo negative adjustment.' })
      .exactOptional(),
    adjustment_positive: z
      .number()
      .meta({ description: 'Credit memo positive adjustment.' })
      .exactOptional(),
    extension_attributes:
      SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema.exactOptional(),
    shipping_amount: z
      .number()
      .meta({ description: 'Credit memo shipping amount.' })
      .exactOptional(),
  })
  .meta({ description: 'Interface CreditmemoCreationArgumentsInterface' })

export type SalesDataCreditmemoCreationArgumentsInterface = z.infer<
  typeof SalesDataCreditmemoCreationArgumentsInterfaceSchema
>

export const SalesDataCreditmemoExtensionInterfaceSchema = z
  .object({
    base_customer_balance_amount: z.number().exactOptional(),
    base_gift_cards_amount: z.number().exactOptional(),
    customer_balance_amount: z.number().exactOptional(),
    gift_cards_amount: z.number().exactOptional(),
    gw_base_price: z.string().exactOptional(),
    gw_base_tax_amount: z.string().exactOptional(),
    gw_card_base_price: z.string().exactOptional(),
    gw_card_base_tax_amount: z.string().exactOptional(),
    gw_card_price: z.string().exactOptional(),
    gw_card_tax_amount: z.string().exactOptional(),
    gw_items_base_price: z.string().exactOptional(),
    gw_items_base_tax_amount: z.string().exactOptional(),
    gw_items_price: z.string().exactOptional(),
    gw_items_tax_amount: z.string().exactOptional(),
    gw_price: z.string().exactOptional(),
    gw_tax_amount: z.string().exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoInterface',
  })

export type SalesDataCreditmemoExtensionInterface = z.infer<
  typeof SalesDataCreditmemoExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemExtensionInterfaceSchema = z
  .object({
    invoice_text_codes: z.array(z.string()).exactOptional(),
    tax_codes: z.array(z.string()).exactOptional(),
    vertex_tax_codes: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemInterface',
  })

export type SalesDataCreditmemoItemExtensionInterface = z.infer<
  typeof SalesDataCreditmemoItemExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemInterfaceSchema = z
  .object({
    additional_data: z.string().meta({ description: 'Additional data.' }).exactOptional(),
    base_cost: z.number().meta({ description: 'The base cost for a credit memo item.' }),
    base_discount_amount: z
      .number()
      .meta({ description: 'The base discount amount for a credit memo item.' })
      .exactOptional(),
    base_discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'The base discount tax compensation amount for a credit memo item.' })
      .exactOptional(),
    base_price: z.number().meta({ description: 'The base price for a credit memo item.' }),
    base_price_incl_tax: z
      .number()
      .meta({ description: 'Base price including tax.' })
      .exactOptional(),
    base_row_total: z.number().meta({ description: 'Base row total.' }).exactOptional(),
    base_row_total_incl_tax: z
      .number()
      .meta({ description: 'Base row total including tax.' })
      .exactOptional(),
    base_tax_amount: z.number().meta({ description: 'Base tax amount.' }).exactOptional(),
    base_weee_tax_applied_amount: z
      .number()
      .meta({ description: 'Base WEEE tax applied amount.' })
      .exactOptional(),
    base_weee_tax_applied_row_amnt: z
      .number()
      .meta({ description: 'Base WEEE tax applied row amount.' })
      .exactOptional(),
    base_weee_tax_disposition: z
      .number()
      .meta({ description: 'Base WEEE tax disposition.' })
      .exactOptional(),
    base_weee_tax_row_disposition: z
      .number()
      .meta({ description: 'Base WEEE tax row disposition.' })
      .exactOptional(),
    description: z.string().meta({ description: 'Description.' }).exactOptional(),
    discount_amount: z.number().meta({ description: 'Discount amount.' }).exactOptional(),
    discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Discount tax compensation amount.' })
      .exactOptional(),
    entity_id: z.int().meta({ description: 'Credit memo item ID.' }),
    extension_attributes: SalesDataCreditmemoItemExtensionInterfaceSchema.exactOptional(),
    name: z.string().meta({ description: 'Name.' }).exactOptional(),
    order_item_id: z.int().meta({ description: 'Order item ID.' }),
    parent_id: z.int().meta({ description: 'Parent ID.' }).exactOptional(),
    price: z.number().meta({ description: 'Price.' }).exactOptional(),
    price_incl_tax: z.number().meta({ description: 'Price including tax.' }).exactOptional(),
    product_id: z.int().meta({ description: 'Product ID.' }).exactOptional(),
    qty: z.number().meta({ description: 'Quantity.' }),
    row_total: z.number().meta({ description: 'Row total.' }).exactOptional(),
    row_total_incl_tax: z
      .number()
      .meta({ description: 'Row total including tax.' })
      .exactOptional(),
    sku: z.string().meta({ description: 'SKU.' }).exactOptional(),
    tax_amount: z.number().meta({ description: 'Tax amount.' }).exactOptional(),
    weee_tax_applied: z.string().meta({ description: 'WEEE tax applied.' }).exactOptional(),
    weee_tax_applied_amount: z
      .number()
      .meta({ description: 'WEEE tax applied amount.' })
      .exactOptional(),
    weee_tax_applied_row_amount: z
      .number()
      .meta({ description: 'WEEE tax applied row amount.' })
      .exactOptional(),
    weee_tax_disposition: z.number().meta({ description: 'WEEE tax disposition.' }).exactOptional(),
    weee_tax_row_disposition: z
      .number()
      .meta({ description: 'WEEE tax row disposition.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Credit memo item interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo item is an invoiced item for which a merchant creates a credit memo.',
  })

export type SalesDataCreditmemoItemInterface = z.infer<
  typeof SalesDataCreditmemoItemInterfaceSchema
>

export const SalesDataCreditmemoInterfaceSchema = z
  .object({
    adjustment: z.number().meta({ description: 'Credit memo adjustment.' }).exactOptional(),
    adjustment_negative: z
      .number()
      .meta({ description: 'Credit memo negative adjustment.' })
      .exactOptional(),
    adjustment_positive: z
      .number()
      .meta({ description: 'Credit memo positive adjustment.' })
      .exactOptional(),
    base_adjustment: z
      .number()
      .meta({ description: 'Credit memo base adjustment.' })
      .exactOptional(),
    base_adjustment_negative: z
      .number()
      .meta({ description: 'Credit memo negative base adjustment.' })
      .exactOptional(),
    base_adjustment_positive: z
      .number()
      .meta({ description: 'Credit memo positive base adjustment.' })
      .exactOptional(),
    base_currency_code: z
      .string()
      .meta({ description: 'Credit memo base currency code.' })
      .exactOptional(),
    base_discount_amount: z
      .number()
      .meta({ description: 'Credit memo base discount amount.' })
      .exactOptional(),
    base_discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Credit memo base discount tax compensation amount.' })
      .exactOptional(),
    base_grand_total: z
      .number()
      .meta({ description: 'Credit memo base grand total.' })
      .exactOptional(),
    base_shipping_amount: z
      .number()
      .meta({ description: 'Credit memo base shipping amount.' })
      .exactOptional(),
    base_shipping_discount_tax_compensation_amnt: z
      .number()
      .meta({ description: 'Credit memo base shipping discount tax compensation amount.' })
      .exactOptional(),
    base_shipping_incl_tax: z
      .number()
      .meta({ description: 'Credit memo base shipping including tax.' })
      .exactOptional(),
    base_shipping_tax_amount: z
      .number()
      .meta({ description: 'Credit memo base shipping tax amount.' })
      .exactOptional(),
    base_subtotal: z.number().meta({ description: 'Credit memo base subtotal.' }).exactOptional(),
    base_subtotal_incl_tax: z
      .number()
      .meta({ description: 'Credit memo base subtotal including tax.' })
      .exactOptional(),
    base_tax_amount: z
      .number()
      .meta({ description: 'Credit memo base tax amount.' })
      .exactOptional(),
    base_to_global_rate: z
      .number()
      .meta({ description: 'Credit memo base-to-global rate.' })
      .exactOptional(),
    base_to_order_rate: z
      .number()
      .meta({ description: 'Credit memo base-to-order rate.' })
      .exactOptional(),
    billing_address_id: z
      .int()
      .meta({ description: 'Credit memo billing address ID.' })
      .exactOptional(),
    comments: z
      .array(SalesDataCreditmemoCommentInterfaceSchema)
      .meta({ description: 'Array of any credit memo comments. Otherwise, null.' })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'Credit memo created-at timestamp.' })
      .exactOptional(),
    creditmemo_status: z.int().meta({ description: 'Credit memo status.' }).exactOptional(),
    discount_amount: z
      .number()
      .meta({ description: 'Credit memo discount amount.' })
      .exactOptional(),
    discount_description: z
      .string()
      .meta({ description: 'Credit memo discount description.' })
      .exactOptional(),
    discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Credit memo discount tax compensation amount.' })
      .exactOptional(),
    email_sent: z.int().meta({ description: 'Credit memo email sent flag value.' }).exactOptional(),
    entity_id: z.int().meta({ description: 'Credit memo ID.' }).exactOptional(),
    extension_attributes: SalesDataCreditmemoExtensionInterfaceSchema.exactOptional(),
    global_currency_code: z
      .string()
      .meta({ description: 'Credit memo global currency code.' })
      .exactOptional(),
    grand_total: z.number().meta({ description: 'Credit memo grand total.' }).exactOptional(),
    increment_id: z.string().meta({ description: 'Credit memo increment ID.' }).exactOptional(),
    invoice_id: z.int().meta({ description: 'Credit memo invoice ID.' }).exactOptional(),
    items: z
      .array(SalesDataCreditmemoItemInterfaceSchema)
      .meta({ description: 'Array of credit memo items.' }),
    order_currency_code: z
      .string()
      .meta({ description: 'Credit memo order currency code.' })
      .exactOptional(),
    order_id: z.int().meta({ description: 'Credit memo order ID.' }),
    shipping_address_id: z
      .int()
      .meta({ description: 'Credit memo shipping address ID.' })
      .exactOptional(),
    shipping_amount: z
      .number()
      .meta({ description: 'Credit memo shipping amount.' })
      .exactOptional(),
    shipping_discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Credit memo shipping discount tax compensation amount.' })
      .exactOptional(),
    shipping_incl_tax: z
      .number()
      .meta({ description: 'Credit memo shipping including tax.' })
      .exactOptional(),
    shipping_tax_amount: z
      .number()
      .meta({ description: 'Credit memo shipping tax amount.' })
      .exactOptional(),
    state: z.int().meta({ description: 'Credit memo state.' }).exactOptional(),
    store_currency_code: z
      .string()
      .meta({ description: 'Credit memo store currency code.' })
      .exactOptional(),
    store_id: z.int().meta({ description: 'Credit memo store ID.' }).exactOptional(),
    store_to_base_rate: z
      .number()
      .meta({ description: 'Credit memo store-to-base rate.' })
      .exactOptional(),
    store_to_order_rate: z
      .number()
      .meta({ description: 'Credit memo store-to-order rate.' })
      .exactOptional(),
    subtotal: z.number().meta({ description: 'Credit memo subtotal.' }).exactOptional(),
    subtotal_incl_tax: z
      .number()
      .meta({ description: 'Credit memo subtotal including tax.' })
      .exactOptional(),
    tax_amount: z.number().meta({ description: 'Credit memo tax amount.' }).exactOptional(),
    transaction_id: z.string().meta({ description: 'Credit memo transaction ID.' }).exactOptional(),
    updated_at: z
      .string()
      .meta({ description: 'Credit memo updated-at timestamp.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Credit memo interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
  })

export type SalesDataCreditmemoInterface = z.infer<typeof SalesDataCreditmemoInterfaceSchema>

export const SalesDataCreditmemoItemCreationExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemCreationInterface',
  })

export type SalesDataCreditmemoItemCreationExtensionInterface = z.infer<
  typeof SalesDataCreditmemoItemCreationExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemCreationInterfaceSchema = z
  .object({
    extension_attributes: SalesDataCreditmemoItemCreationExtensionInterfaceSchema.exactOptional(),
    order_item_id: z.int().meta({ description: 'Order item ID.' }),
    qty: z.number().meta({ description: 'Quantity.' }),
  })
  .meta({ description: 'Interface CreditmemoItemCreationInterface' })

export type SalesDataCreditmemoItemCreationInterface = z.infer<
  typeof SalesDataCreditmemoItemCreationInterfaceSchema
>

export const SalesDataCreditmemoSearchResultInterfaceSchema = z
  .object({
    items: z
      .array(SalesDataCreditmemoInterfaceSchema)
      .meta({ description: 'Array of collection items.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({
    description:
      'Credit memo search result interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
  })

export type SalesDataCreditmemoSearchResultInterface = z.infer<
  typeof SalesDataCreditmemoSearchResultInterfaceSchema
>

export const SalesDataInvoiceCommentCreationExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentCreationInterface',
  })

export type SalesDataInvoiceCommentCreationExtensionInterface = z.infer<
  typeof SalesDataInvoiceCommentCreationExtensionInterfaceSchema
>

export const SalesDataInvoiceCommentCreationInterfaceSchema = z
  .object({
    comment: z.string().meta({ description: 'Comment.' }),
    extension_attributes: SalesDataInvoiceCommentCreationExtensionInterfaceSchema.exactOptional(),
    is_visible_on_front: z.int().meta({ description: 'Is-visible-on-storefront flag value.' }),
  })
  .meta({ description: 'Interface InvoiceCommentCreationInterface' })

export type SalesDataInvoiceCommentCreationInterface = z.infer<
  typeof SalesDataInvoiceCommentCreationInterfaceSchema
>

export const SalesDataInvoiceCommentExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentInterface',
  })

export type SalesDataInvoiceCommentExtensionInterface = z.infer<
  typeof SalesDataInvoiceCommentExtensionInterfaceSchema
>

export const SalesDataInvoiceCommentInterfaceSchema = z
  .object({
    comment: z.string().meta({ description: 'Comment.' }),
    created_at: z.string().meta({ description: 'Created-at timestamp.' }).exactOptional(),
    entity_id: z.int().meta({ description: 'Invoice ID.' }).exactOptional(),
    extension_attributes: SalesDataInvoiceCommentExtensionInterfaceSchema.exactOptional(),
    is_customer_notified: z.int().meta({ description: 'Is-customer-notified flag value.' }),
    is_visible_on_front: z.int().meta({ description: 'Is-visible-on-storefront flag value.' }),
    parent_id: z.int().meta({ description: 'Parent ID.' }),
  })
  .meta({
    description:
      'Invoice comment interface. An invoice is a record of the receipt of payment for an order. An invoice can include comments that detail the invoice history.',
  })

export type SalesDataInvoiceCommentInterface = z.infer<
  typeof SalesDataInvoiceCommentInterfaceSchema
>

export const SalesDataInvoiceCommentSearchResultInterfaceSchema = z
  .object({
    items: z
      .array(SalesDataInvoiceCommentInterfaceSchema)
      .meta({ description: 'Array of collection items.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({
    description:
      'Invoice comment search result interface. An invoice is a record of the receipt of payment for an order. An invoice can include comments that detail the invoice history.',
  })

export type SalesDataInvoiceCommentSearchResultInterface = z.infer<
  typeof SalesDataInvoiceCommentSearchResultInterfaceSchema
>

export const SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCreationArgumentsInterface',
  })

export type SalesDataInvoiceCreationArgumentsExtensionInterface = z.infer<
  typeof SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataInvoiceCreationArgumentsInterfaceSchema = z
  .object({
    extension_attributes: SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema.exactOptional(),
  })
  .meta({ description: 'Interface for creation arguments for Invoice.' })

export type SalesDataInvoiceCreationArgumentsInterface = z.infer<
  typeof SalesDataInvoiceCreationArgumentsInterfaceSchema
>

export const SalesDataOrderAddressExtensionInterfaceSchema = z
  .object({ checkout_fields: z.array(FrameworkAttributeInterfaceSchema).exactOptional() })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderAddressInterface',
  })

export type SalesDataOrderAddressExtensionInterface = z.infer<
  typeof SalesDataOrderAddressExtensionInterfaceSchema
>

export const SalesDataOrderAddressInterfaceSchema = z
  .object({
    address_type: z.string().meta({ description: 'Address type.' }),
    city: z.string().meta({ description: 'City.' }),
    company: z.string().meta({ description: 'Company.' }).exactOptional(),
    country_id: z.string().meta({ description: 'Country ID.' }),
    customer_address_id: z.int().meta({ description: 'Country address ID.' }).exactOptional(),
    customer_id: z.int().meta({ description: 'Customer ID.' }).exactOptional(),
    email: z.string().meta({ description: 'Email address.' }).exactOptional(),
    entity_id: z.int().meta({ description: 'Order address ID.' }).exactOptional(),
    extension_attributes: SalesDataOrderAddressExtensionInterfaceSchema.exactOptional(),
    fax: z.string().meta({ description: 'Fax number.' }).exactOptional(),
    firstname: z.string().meta({ description: 'First name.' }),
    lastname: z.string().meta({ description: 'Last name.' }),
    middlename: z.string().meta({ description: 'Middle name.' }).exactOptional(),
    parent_id: z.int().meta({ description: 'Parent ID.' }).exactOptional(),
    postcode: z.string().meta({ description: 'Postal code.' }),
    prefix: z.string().meta({ description: 'Prefix.' }).exactOptional(),
    region: z.string().meta({ description: 'Region.' }).exactOptional(),
    region_code: z.string().meta({ description: 'Region code.' }).exactOptional(),
    region_id: z.int().meta({ description: 'Region ID.' }).exactOptional(),
    street: z
      .array(z.string())
      .meta({ description: 'Array of any street values. Otherwise, null.' })
      .exactOptional(),
    suffix: z.string().meta({ description: 'Suffix.' }).exactOptional(),
    telephone: z.string().meta({ description: 'Telephone number.' }),
    vat_id: z.string().meta({ description: 'VAT ID.' }).exactOptional(),
    vat_is_valid: z.int().meta({ description: 'VAT-is-valid flag value.' }).exactOptional(),
    vat_request_date: z.string().meta({ description: 'VAT request date.' }).exactOptional(),
    vat_request_id: z.string().meta({ description: 'VAT request ID.' }).exactOptional(),
    vat_request_success: z
      .int()
      .meta({ description: 'VAT-request-success flag value.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Order address interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })

export type SalesDataOrderAddressInterface = z.infer<typeof SalesDataOrderAddressInterfaceSchema>

export const TaxDataAppliedTaxRateExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\AppliedTaxRateInterface',
  })

export type TaxDataAppliedTaxRateExtensionInterface = z.infer<
  typeof TaxDataAppliedTaxRateExtensionInterfaceSchema
>

export const TaxDataAppliedTaxRateInterfaceSchema = z
  .object({
    code: z.string().meta({ description: 'Code' }).exactOptional(),
    extension_attributes: TaxDataAppliedTaxRateExtensionInterfaceSchema.exactOptional(),
    percent: z.number().meta({ description: 'Tax Percent' }).exactOptional(),
    title: z.string().meta({ description: 'Title' }).exactOptional(),
  })
  .meta({ description: 'Applied tax rate interface.' })

export type TaxDataAppliedTaxRateInterface = z.infer<typeof TaxDataAppliedTaxRateInterfaceSchema>

export const TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema = z
  .object({ rates: z.array(TaxDataAppliedTaxRateInterfaceSchema).exactOptional() })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsAppliedTaxInterface',
  })

export type TaxDataOrderTaxDetailsAppliedTaxExtensionInterface = z.infer<
  typeof TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema
>

export const TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema = z
  .object({
    amount: z.number().meta({ description: 'Tax amount' }),
    base_amount: z.number().meta({ description: 'Tax amount in base currency' }),
    code: z.string().meta({ description: 'Code' }).exactOptional(),
    extension_attributes: TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema.exactOptional(),
    percent: z.number().meta({ description: 'Tax Percent' }).exactOptional(),
    title: z.string().meta({ description: 'Title' }).exactOptional(),
  })
  .meta({ description: 'Interface OrderTaxDetailsAppliedTaxInterface' })

export type TaxDataOrderTaxDetailsAppliedTaxInterface = z.infer<
  typeof TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema
>

export const TaxDataOrderTaxDetailsItemExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsItemInterface',
  })

export type TaxDataOrderTaxDetailsItemExtensionInterface = z.infer<
  typeof TaxDataOrderTaxDetailsItemExtensionInterfaceSchema
>

export const TaxDataOrderTaxDetailsItemInterfaceSchema = z
  .object({
    applied_taxes: z
      .array(TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema)
      .meta({ description: 'Applied taxes' })
      .exactOptional(),
    associated_item_id: z
      .int()
      .meta({
        description:
          'Associated item id if this item is associated with another item, null otherwise',
      })
      .exactOptional(),
    extension_attributes: TaxDataOrderTaxDetailsItemExtensionInterfaceSchema.exactOptional(),
    item_id: z.int().meta({ description: 'Item id if this item is a product' }).exactOptional(),
    type: z
      .string()
      .meta({ description: 'Type (shipping, product, weee, gift wrapping, etc)' })
      .exactOptional(),
  })
  .meta({ description: 'Interface OrderTaxDetailsItemInterface' })

export type TaxDataOrderTaxDetailsItemInterface = z.infer<
  typeof TaxDataOrderTaxDetailsItemInterfaceSchema
>

export const SalesDataShippingAssignmentExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingAssignmentInterface',
  })

export type SalesDataShippingAssignmentExtensionInterface = z.infer<
  typeof SalesDataShippingAssignmentExtensionInterfaceSchema
>

export const SalesDataOrderItemExtensionInterfaceSchema = z
  .object({
    gift_message: GiftMessageDataMessageInterfaceSchema.exactOptional(),
    gw_base_price: z.string().exactOptional(),
    gw_base_price_invoiced: z.string().exactOptional(),
    gw_base_price_refunded: z.string().exactOptional(),
    gw_base_tax_amount: z.string().exactOptional(),
    gw_base_tax_amount_invoiced: z.string().exactOptional(),
    gw_base_tax_amount_refunded: z.string().exactOptional(),
    gw_id: z.string().exactOptional(),
    gw_price: z.string().exactOptional(),
    gw_price_invoiced: z.string().exactOptional(),
    gw_price_refunded: z.string().exactOptional(),
    gw_tax_amount: z.string().exactOptional(),
    gw_tax_amount_invoiced: z.string().exactOptional(),
    gw_tax_amount_refunded: z.string().exactOptional(),
    invoice_text_codes: z.array(z.string()).exactOptional(),
    tax_codes: z.array(z.string()).exactOptional(),
    vertex_tax_codes: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderItemInterface',
  })

export type SalesDataOrderItemExtensionInterface = z.infer<
  typeof SalesDataOrderItemExtensionInterfaceSchema
>

type SalesDataOrderItemInterfaceType = {
  additional_data?: string
  amount_refunded?: number
  applied_rule_ids?: string
  base_amount_refunded?: number
  base_cost?: number
  base_discount_amount?: number
  base_discount_invoiced?: number
  base_discount_refunded?: number
  base_discount_tax_compensation_amount?: number
  base_discount_tax_compensation_invoiced?: number
  base_discount_tax_compensation_refunded?: number
  base_original_price?: number
  base_price?: number
  base_price_incl_tax?: number
  base_row_invoiced?: number
  base_row_total?: number
  base_row_total_incl_tax?: number
  base_tax_amount?: number
  base_tax_before_discount?: number
  base_tax_invoiced?: number
  base_tax_refunded?: number
  base_weee_tax_applied_amount?: number
  base_weee_tax_applied_row_amnt?: number
  base_weee_tax_disposition?: number
  base_weee_tax_row_disposition?: number
  created_at?: string
  description?: string
  discount_amount?: number
  discount_invoiced?: number
  discount_percent?: number
  discount_refunded?: number
  discount_tax_compensation_amount?: number
  discount_tax_compensation_canceled?: number
  discount_tax_compensation_invoiced?: number
  discount_tax_compensation_refunded?: number
  event_id?: number
  ext_order_item_id?: string
  extension_attributes?: z.infer<typeof SalesDataOrderItemExtensionInterfaceSchema>
  free_shipping?: number
  gw_base_price?: number
  gw_base_price_invoiced?: number
  gw_base_price_refunded?: number
  gw_base_tax_amount?: number
  gw_base_tax_amount_invoiced?: number
  gw_base_tax_amount_refunded?: number
  gw_id?: number
  gw_price?: number
  gw_price_invoiced?: number
  gw_price_refunded?: number
  gw_tax_amount?: number
  gw_tax_amount_invoiced?: number
  gw_tax_amount_refunded?: number
  is_qty_decimal?: number
  is_virtual?: number
  item_id?: number
  locked_do_invoice?: number
  locked_do_ship?: number
  name?: string
  no_discount?: number
  order_id?: number
  original_price?: number
  parent_item?: SalesDataOrderItemInterfaceType
  parent_item_id?: number
  price?: number
  price_incl_tax?: number
  product_id?: number
  product_option?: z.infer<typeof CatalogDataProductOptionInterfaceSchema>
  product_type?: string
  qty_backordered?: number
  qty_canceled?: number
  qty_invoiced?: number
  qty_ordered?: number
  qty_refunded?: number
  qty_returned?: number
  qty_shipped?: number
  quote_item_id?: number
  row_invoiced?: number
  row_total?: number
  row_total_incl_tax?: number
  row_weight?: number
  sku: string
  store_id?: number
  tax_amount?: number
  tax_before_discount?: number
  tax_canceled?: number
  tax_invoiced?: number
  tax_percent?: number
  tax_refunded?: number
  updated_at?: string
  weee_tax_applied?: string
  weee_tax_applied_amount?: number
  weee_tax_applied_row_amount?: number
  weee_tax_disposition?: number
  weee_tax_row_disposition?: number
  weight?: number
}

export const SalesDataOrderItemInterfaceSchema: z.ZodType<SalesDataOrderItemInterfaceType> = z
  .object({
    additional_data: z.string().meta({ description: 'Additional data.' }).exactOptional(),
    amount_refunded: z.number().meta({ description: 'Amount refunded.' }).exactOptional(),
    applied_rule_ids: z.string().meta({ description: 'Applied rule IDs.' }).exactOptional(),
    base_amount_refunded: z.number().meta({ description: 'Base amount refunded.' }).exactOptional(),
    base_cost: z.number().meta({ description: 'Base cost.' }).exactOptional(),
    base_discount_amount: z.number().meta({ description: 'Base discount amount.' }).exactOptional(),
    base_discount_invoiced: z
      .number()
      .meta({ description: 'Base discount invoiced.' })
      .exactOptional(),
    base_discount_refunded: z
      .number()
      .meta({ description: 'Base discount refunded.' })
      .exactOptional(),
    base_discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Base discount tax compensation amount.' })
      .exactOptional(),
    base_discount_tax_compensation_invoiced: z
      .number()
      .meta({ description: 'Base discount tax compensation invoiced.' })
      .exactOptional(),
    base_discount_tax_compensation_refunded: z
      .number()
      .meta({ description: 'Base discount tax compensation refunded.' })
      .exactOptional(),
    base_original_price: z.number().meta({ description: 'Base original price.' }).exactOptional(),
    base_price: z.number().meta({ description: 'Base price.' }).exactOptional(),
    base_price_incl_tax: z
      .number()
      .meta({ description: 'Base price including tax.' })
      .exactOptional(),
    base_row_invoiced: z.number().meta({ description: 'Base row invoiced.' }).exactOptional(),
    base_row_total: z.number().meta({ description: 'Base row total.' }).exactOptional(),
    base_row_total_incl_tax: z
      .number()
      .meta({ description: 'Base row total including tax.' })
      .exactOptional(),
    base_tax_amount: z.number().meta({ description: 'Base tax amount.' }).exactOptional(),
    base_tax_before_discount: z
      .number()
      .meta({ description: 'Base tax before discount.' })
      .exactOptional(),
    base_tax_invoiced: z.number().meta({ description: 'Base tax invoiced.' }).exactOptional(),
    base_tax_refunded: z.number().meta({ description: 'Base tax refunded.' }).exactOptional(),
    base_weee_tax_applied_amount: z
      .number()
      .meta({ description: 'Base WEEE tax applied amount.' })
      .exactOptional(),
    base_weee_tax_applied_row_amnt: z
      .number()
      .meta({ description: 'Base WEEE tax applied row amount.' })
      .exactOptional(),
    base_weee_tax_disposition: z
      .number()
      .meta({ description: 'Base WEEE tax disposition.' })
      .exactOptional(),
    base_weee_tax_row_disposition: z
      .number()
      .meta({ description: 'Base WEEE tax row disposition.' })
      .exactOptional(),
    created_at: z.string().meta({ description: 'Created-at timestamp.' }).exactOptional(),
    description: z.string().meta({ description: 'Description.' }).exactOptional(),
    discount_amount: z.number().meta({ description: 'Discount amount.' }).exactOptional(),
    discount_invoiced: z.number().meta({ description: 'Discount invoiced.' }).exactOptional(),
    discount_percent: z.number().meta({ description: 'Discount percent.' }).exactOptional(),
    discount_refunded: z.number().meta({ description: 'Discount refunded.' }).exactOptional(),
    discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Discount tax compensation amount.' })
      .exactOptional(),
    discount_tax_compensation_canceled: z
      .number()
      .meta({ description: 'Discount tax compensation canceled.' })
      .exactOptional(),
    discount_tax_compensation_invoiced: z
      .number()
      .meta({ description: 'Discount tax compensation invoiced.' })
      .exactOptional(),
    discount_tax_compensation_refunded: z
      .number()
      .meta({ description: 'Discount tax compensation refunded.' })
      .exactOptional(),
    event_id: z.int().meta({ description: 'Event ID.' }).exactOptional(),
    ext_order_item_id: z.string().meta({ description: 'External order item ID.' }).exactOptional(),
    extension_attributes: SalesDataOrderItemExtensionInterfaceSchema.exactOptional(),
    free_shipping: z.int().meta({ description: 'Free-shipping flag value.' }).exactOptional(),
    gw_base_price: z.number().meta({ description: 'GW base price.' }).exactOptional(),
    gw_base_price_invoiced: z
      .number()
      .meta({ description: 'GW base price invoiced.' })
      .exactOptional(),
    gw_base_price_refunded: z
      .number()
      .meta({ description: 'GW base price refunded.' })
      .exactOptional(),
    gw_base_tax_amount: z.number().meta({ description: 'GW base tax amount.' }).exactOptional(),
    gw_base_tax_amount_invoiced: z
      .number()
      .meta({ description: 'GW base tax amount invoiced.' })
      .exactOptional(),
    gw_base_tax_amount_refunded: z
      .number()
      .meta({ description: 'GW base tax amount refunded.' })
      .exactOptional(),
    gw_id: z.int().meta({ description: 'GW ID.' }).exactOptional(),
    gw_price: z.number().meta({ description: 'GW price.' }).exactOptional(),
    gw_price_invoiced: z.number().meta({ description: 'GW price invoiced.' }).exactOptional(),
    gw_price_refunded: z.number().meta({ description: 'GW price refunded.' }).exactOptional(),
    gw_tax_amount: z.number().meta({ description: 'GW tax amount.' }).exactOptional(),
    gw_tax_amount_invoiced: z
      .number()
      .meta({ description: 'GW tax amount invoiced.' })
      .exactOptional(),
    gw_tax_amount_refunded: z
      .number()
      .meta({ description: 'GW tax amount refunded.' })
      .exactOptional(),
    is_qty_decimal: z
      .int()
      .meta({ description: 'Is-quantity-decimal flag value.' })
      .exactOptional(),
    is_virtual: z.int().meta({ description: 'Is-virtual flag value.' }).exactOptional(),
    item_id: z.int().meta({ description: 'Item ID.' }).exactOptional(),
    locked_do_invoice: z
      .int()
      .meta({ description: 'Locked DO invoice flag value.' })
      .exactOptional(),
    locked_do_ship: z.int().meta({ description: 'Locked DO ship flag value.' }).exactOptional(),
    name: z.string().meta({ description: 'Name.' }).exactOptional(),
    no_discount: z.int().meta({ description: 'No-discount flag value.' }).exactOptional(),
    order_id: z.int().meta({ description: 'Order ID.' }).exactOptional(),
    original_price: z.number().meta({ description: 'Original price.' }).exactOptional(),
    parent_item: z.lazy(() => SalesDataOrderItemInterfaceSchema).exactOptional(),
    parent_item_id: z.int().meta({ description: 'Parent item ID.' }).exactOptional(),
    price: z.number().meta({ description: 'Price.' }).exactOptional(),
    price_incl_tax: z.number().meta({ description: 'Price including tax.' }).exactOptional(),
    product_id: z.int().meta({ description: 'Product ID.' }).exactOptional(),
    product_option: CatalogDataProductOptionInterfaceSchema.exactOptional(),
    product_type: z.string().meta({ description: 'Product type.' }).exactOptional(),
    qty_backordered: z.number().meta({ description: 'Quantity backordered.' }).exactOptional(),
    qty_canceled: z.number().meta({ description: 'Quantity canceled.' }).exactOptional(),
    qty_invoiced: z.number().meta({ description: 'Quantity invoiced.' }).exactOptional(),
    qty_ordered: z.number().meta({ description: 'Quantity ordered.' }).exactOptional(),
    qty_refunded: z.number().meta({ description: 'Quantity refunded.' }).exactOptional(),
    qty_returned: z.number().meta({ description: 'Quantity returned.' }).exactOptional(),
    qty_shipped: z.number().meta({ description: 'Quantity shipped.' }).exactOptional(),
    quote_item_id: z.int().meta({ description: 'Quote item ID.' }).exactOptional(),
    row_invoiced: z.number().meta({ description: 'Row invoiced.' }).exactOptional(),
    row_total: z.number().meta({ description: 'Row total.' }).exactOptional(),
    row_total_incl_tax: z
      .number()
      .meta({ description: 'Row total including tax.' })
      .exactOptional(),
    row_weight: z.number().meta({ description: 'Row weight.' }).exactOptional(),
    sku: z.string().meta({ description: 'SKU.' }),
    store_id: z.int().meta({ description: 'Store ID.' }).exactOptional(),
    tax_amount: z.number().meta({ description: 'Tax amount.' }).exactOptional(),
    tax_before_discount: z.number().meta({ description: 'Tax before discount.' }).exactOptional(),
    tax_canceled: z.number().meta({ description: 'Tax canceled.' }).exactOptional(),
    tax_invoiced: z.number().meta({ description: 'Tax invoiced.' }).exactOptional(),
    tax_percent: z.number().meta({ description: 'Tax percent.' }).exactOptional(),
    tax_refunded: z.number().meta({ description: 'Tax refunded.' }).exactOptional(),
    updated_at: z.string().meta({ description: 'Updated-at timestamp.' }).exactOptional(),
    weee_tax_applied: z.string().meta({ description: 'WEEE tax applied.' }).exactOptional(),
    weee_tax_applied_amount: z
      .number()
      .meta({ description: 'WEEE tax applied amount.' })
      .exactOptional(),
    weee_tax_applied_row_amount: z
      .number()
      .meta({ description: 'WEEE tax applied row amount.' })
      .exactOptional(),
    weee_tax_disposition: z.number().meta({ description: 'WEEE tax disposition.' }).exactOptional(),
    weee_tax_row_disposition: z
      .number()
      .meta({ description: 'WEEE tax row disposition.' })
      .exactOptional(),
    weight: z.number().meta({ description: 'Weight.' }).exactOptional(),
  })
  .meta({
    description:
      'Order item interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })

export type SalesDataOrderItemInterface = z.infer<typeof SalesDataOrderItemInterfaceSchema>

export const TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema = z
  .object({
    city: z.string(),
    collection_point_id: z.string(),
    country: z.string(),
    name: z.string(),
    postcode: z.string(),
    recipient_address_id: z.int(),
    region: z.string(),
    street: z.array(z.string()),
  })
  .meta({ description: 'Temando Order Collection Point Interface – Order Details/Fulfillment' })

export type TemandoShippingDataCollectionPointOrderCollectionPointInterface = z.infer<
  typeof TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema
>

export const TemandoShippingDataOrderShippingExperienceInterfaceSchema = z
  .object({ code: z.string(), cost: z.number(), label: z.string() })
  .meta({
    description:
      'Temando Shipping Experience Interface Local representation of a shipping rate in checkout. A set of shipping experiences is the result of creating an order at the Temando platform. (!) Needs to reside in Api namespace because selected shipping experience is exposed to public as a ShippingInterface extension attribute.',
  })

export type TemandoShippingDataOrderShippingExperienceInterface = z.infer<
  typeof TemandoShippingDataOrderShippingExperienceInterfaceSchema
>

export const SalesDataShippingExtensionInterfaceSchema = z
  .object({
    collection_point:
      TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema.exactOptional(),
    ext_order_id: z.string().exactOptional(),
    shipping_experience: TemandoShippingDataOrderShippingExperienceInterfaceSchema.exactOptional(),
  })
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingInterface',
  })

export type SalesDataShippingExtensionInterface = z.infer<
  typeof SalesDataShippingExtensionInterfaceSchema
>

export const SalesDataTotalExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TotalInterface',
  })

export type SalesDataTotalExtensionInterface = z.infer<
  typeof SalesDataTotalExtensionInterfaceSchema
>

export const SalesDataTotalInterfaceSchema = z
  .object({
    base_shipping_amount: z.number().meta({ description: 'Base shipping amount.' }).exactOptional(),
    base_shipping_canceled: z
      .number()
      .meta({ description: 'Base shipping canceled.' })
      .exactOptional(),
    base_shipping_discount_amount: z
      .number()
      .meta({ description: 'Base shipping discount amount.' })
      .exactOptional(),
    base_shipping_discount_tax_compensation_amnt: z
      .number()
      .meta({ description: 'Base shipping discount tax compensation amount.' })
      .exactOptional(),
    base_shipping_incl_tax: z
      .number()
      .meta({ description: 'Base shipping including tax.' })
      .exactOptional(),
    base_shipping_invoiced: z
      .number()
      .meta({ description: 'Base shipping invoiced.' })
      .exactOptional(),
    base_shipping_refunded: z
      .number()
      .meta({ description: 'Base shipping refunded.' })
      .exactOptional(),
    base_shipping_tax_amount: z
      .number()
      .meta({ description: 'Base shipping tax amount.' })
      .exactOptional(),
    base_shipping_tax_refunded: z
      .number()
      .meta({ description: 'Base shipping tax refunded.' })
      .exactOptional(),
    extension_attributes: SalesDataTotalExtensionInterfaceSchema.exactOptional(),
    shipping_amount: z.number().meta({ description: 'Shipping amount.' }).exactOptional(),
    shipping_canceled: z
      .number()
      .meta({ description: 'Shipping canceled amount.' })
      .exactOptional(),
    shipping_discount_amount: z
      .number()
      .meta({ description: 'Shipping discount amount.' })
      .exactOptional(),
    shipping_discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Shipping discount tax compensation amount.' })
      .exactOptional(),
    shipping_incl_tax: z
      .number()
      .meta({ description: 'Shipping including tax amount.' })
      .exactOptional(),
    shipping_invoiced: z
      .number()
      .meta({ description: 'Shipping invoiced amount.' })
      .exactOptional(),
    shipping_refunded: z
      .number()
      .meta({ description: 'Shipping refunded amount.' })
      .exactOptional(),
    shipping_tax_amount: z.number().meta({ description: 'Shipping tax amount.' }).exactOptional(),
    shipping_tax_refunded: z
      .number()
      .meta({ description: 'Shipping tax refunded amount.' })
      .exactOptional(),
  })
  .meta({ description: 'Interface TotalInterface' })

export type SalesDataTotalInterface = z.infer<typeof SalesDataTotalInterfaceSchema>

export const SalesDataShippingInterfaceSchema = z
  .object({
    address: SalesDataOrderAddressInterfaceSchema.exactOptional(),
    extension_attributes: SalesDataShippingExtensionInterfaceSchema.exactOptional(),
    method: z.string().meta({ description: 'Shipping method' }).exactOptional(),
    total: SalesDataTotalInterfaceSchema.exactOptional(),
  })
  .meta({ description: 'Interface ShippingInterface' })

export type SalesDataShippingInterface = z.infer<typeof SalesDataShippingInterfaceSchema>

export const SalesDataShippingAssignmentInterfaceSchema = z
  .object({
    extension_attributes: SalesDataShippingAssignmentExtensionInterfaceSchema.exactOptional(),
    items: z
      .array(SalesDataOrderItemInterfaceSchema)
      .meta({ description: 'Order items of shipping assignment' }),
    shipping: SalesDataShippingInterfaceSchema,
    stock_id: z.int().meta({ description: 'Stock id' }).exactOptional(),
  })
  .meta({ description: 'Interface ShippingAssignmentInterface' })

export type SalesDataShippingAssignmentInterface = z.infer<
  typeof SalesDataShippingAssignmentInterfaceSchema
>

export const SalesDataOrderExtensionInterfaceSchema = z
  .object({
    amazon_order_reference_id: z.string().exactOptional(),
    applied_taxes: z.array(TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema).exactOptional(),
    base_customer_balance_amount: z.number().exactOptional(),
    base_customer_balance_invoiced: z.number().exactOptional(),
    base_customer_balance_refunded: z.number().exactOptional(),
    base_customer_balance_total_refunded: z.number().exactOptional(),
    base_gift_cards_amount: z.number().exactOptional(),
    base_gift_cards_invoiced: z.number().exactOptional(),
    base_gift_cards_refunded: z.number().exactOptional(),
    base_reward_currency_amount: z.number().exactOptional(),
    company_order_attributes: CompanyDataCompanyOrderInterfaceSchema.exactOptional(),
    converting_from_quote: z.boolean().exactOptional(),
    customer_balance_amount: z.number().exactOptional(),
    customer_balance_invoiced: z.number().exactOptional(),
    customer_balance_refunded: z.number().exactOptional(),
    customer_balance_total_refunded: z.number().exactOptional(),
    gift_cards: z.array(GiftCardAccountDataGiftCardInterfaceSchema).exactOptional(),
    gift_cards_amount: z.number().exactOptional(),
    gift_cards_invoiced: z.number().exactOptional(),
    gift_cards_refunded: z.number().exactOptional(),
    gift_message: GiftMessageDataMessageInterfaceSchema.exactOptional(),
    gw_add_card: z.string().exactOptional(),
    gw_allow_gift_receipt: z.string().exactOptional(),
    gw_base_price: z.string().exactOptional(),
    gw_base_price_incl_tax: z.string().exactOptional(),
    gw_base_price_invoiced: z.string().exactOptional(),
    gw_base_price_refunded: z.string().exactOptional(),
    gw_base_tax_amount: z.string().exactOptional(),
    gw_base_tax_amount_invoiced: z.string().exactOptional(),
    gw_base_tax_amount_refunded: z.string().exactOptional(),
    gw_card_base_price: z.string().exactOptional(),
    gw_card_base_price_incl_tax: z.string().exactOptional(),
    gw_card_base_price_invoiced: z.string().exactOptional(),
    gw_card_base_price_refunded: z.string().exactOptional(),
    gw_card_base_tax_amount: z.string().exactOptional(),
    gw_card_base_tax_invoiced: z.string().exactOptional(),
    gw_card_base_tax_refunded: z.string().exactOptional(),
    gw_card_price: z.string().exactOptional(),
    gw_card_price_incl_tax: z.string().exactOptional(),
    gw_card_price_invoiced: z.string().exactOptional(),
    gw_card_price_refunded: z.string().exactOptional(),
    gw_card_tax_amount: z.string().exactOptional(),
    gw_card_tax_invoiced: z.string().exactOptional(),
    gw_card_tax_refunded: z.string().exactOptional(),
    gw_id: z.string().exactOptional(),
    gw_items_base_price: z.string().exactOptional(),
    gw_items_base_price_incl_tax: z.string().exactOptional(),
    gw_items_base_price_invoiced: z.string().exactOptional(),
    gw_items_base_price_refunded: z.string().exactOptional(),
    gw_items_base_tax_amount: z.string().exactOptional(),
    gw_items_base_tax_invoiced: z.string().exactOptional(),
    gw_items_base_tax_refunded: z.string().exactOptional(),
    gw_items_price: z.string().exactOptional(),
    gw_items_price_incl_tax: z.string().exactOptional(),
    gw_items_price_invoiced: z.string().exactOptional(),
    gw_items_price_refunded: z.string().exactOptional(),
    gw_items_tax_amount: z.string().exactOptional(),
    gw_items_tax_invoiced: z.string().exactOptional(),
    gw_items_tax_refunded: z.string().exactOptional(),
    gw_price: z.string().exactOptional(),
    gw_price_incl_tax: z.string().exactOptional(),
    gw_price_invoiced: z.string().exactOptional(),
    gw_price_refunded: z.string().exactOptional(),
    gw_tax_amount: z.string().exactOptional(),
    gw_tax_amount_invoiced: z.string().exactOptional(),
    gw_tax_amount_refunded: z.string().exactOptional(),
    item_applied_taxes: z.array(TaxDataOrderTaxDetailsItemInterfaceSchema).exactOptional(),
    payment_additional_info: z
      .array(PaymentDataPaymentAdditionalInfoInterfaceSchema)
      .exactOptional(),
    reward_currency_amount: z.number().exactOptional(),
    reward_points_balance: z.int().exactOptional(),
    shipping_assignments: z.array(SalesDataShippingAssignmentInterfaceSchema).exactOptional(),
  })
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderInterface',
  })

export type SalesDataOrderExtensionInterface = z.infer<
  typeof SalesDataOrderExtensionInterfaceSchema
>

export const VaultDataPaymentTokenInterfaceSchema = z
  .object({
    created_at: z.string().meta({ description: 'Token creation timestamp' }).exactOptional(),
    customer_id: z.int().meta({ description: 'Customer ID.' }).exactOptional(),
    entity_id: z.int().meta({ description: 'Entity ID.' }).exactOptional(),
    expires_at: z.string().meta({ description: 'Token expiration timestamp' }).exactOptional(),
    gateway_token: z.string().meta({ description: 'Gateway token ID' }),
    is_active: z.boolean().meta({ description: 'Is active.' }),
    is_visible: z.boolean().meta({ description: 'Is visible.' }),
    payment_method_code: z.string().meta({ description: 'Payment method code' }),
    public_hash: z.string().meta({ description: 'Public hash' }),
    token_details: z.string().meta({ description: 'Token details' }),
    type: z.string().meta({ description: 'Type' }),
  })
  .meta({ description: 'Gateway vault payment token interface.' })

export type VaultDataPaymentTokenInterface = z.infer<typeof VaultDataPaymentTokenInterfaceSchema>

export const SalesDataOrderPaymentExtensionInterfaceSchema = z
  .object({ vault_payment_token: VaultDataPaymentTokenInterfaceSchema.exactOptional() })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderPaymentInterface',
  })

export type SalesDataOrderPaymentExtensionInterface = z.infer<
  typeof SalesDataOrderPaymentExtensionInterfaceSchema
>

export const SalesDataOrderPaymentInterfaceSchema = z
  .object({
    account_status: z.string().meta({ description: 'Account status.' }),
    additional_data: z.string().meta({ description: 'Additional data.' }).exactOptional(),
    additional_information: z
      .array(z.string())
      .meta({ description: 'Array of additional information.' }),
    address_status: z.string().meta({ description: 'Address status.' }).exactOptional(),
    amount_authorized: z.number().meta({ description: 'Amount authorized.' }).exactOptional(),
    amount_canceled: z.number().meta({ description: 'Amount canceled.' }).exactOptional(),
    amount_ordered: z.number().meta({ description: 'Amount ordered.' }).exactOptional(),
    amount_paid: z.number().meta({ description: 'Amount paid.' }).exactOptional(),
    amount_refunded: z.number().meta({ description: 'Amount refunded.' }).exactOptional(),
    anet_trans_method: z.string().meta({ description: 'Anet transaction method.' }).exactOptional(),
    base_amount_authorized: z
      .number()
      .meta({ description: 'Base amount authorized.' })
      .exactOptional(),
    base_amount_canceled: z.number().meta({ description: 'Base amount canceled.' }).exactOptional(),
    base_amount_ordered: z.number().meta({ description: 'Base amount ordered.' }).exactOptional(),
    base_amount_paid: z.number().meta({ description: 'Base amount paid.' }).exactOptional(),
    base_amount_paid_online: z
      .number()
      .meta({ description: 'Base amount paid online.' })
      .exactOptional(),
    base_amount_refunded: z.number().meta({ description: 'Base amount refunded.' }).exactOptional(),
    base_amount_refunded_online: z
      .number()
      .meta({ description: 'Base amount refunded online.' })
      .exactOptional(),
    base_shipping_amount: z.number().meta({ description: 'Base shipping amount.' }).exactOptional(),
    base_shipping_captured: z
      .number()
      .meta({ description: 'Base shipping captured amount.' })
      .exactOptional(),
    base_shipping_refunded: z
      .number()
      .meta({ description: 'Base shipping refunded amount.' })
      .exactOptional(),
    cc_approval: z.string().meta({ description: 'Credit card approval.' }).exactOptional(),
    cc_avs_status: z.string().meta({ description: 'Credit card avs status.' }).exactOptional(),
    cc_cid_status: z.string().meta({ description: 'Credit card CID status.' }).exactOptional(),
    cc_debug_request_body: z
      .string()
      .meta({ description: 'Credit card debug request body.' })
      .exactOptional(),
    cc_debug_response_body: z
      .string()
      .meta({ description: 'Credit card debug response body.' })
      .exactOptional(),
    cc_debug_response_serialized: z
      .string()
      .meta({ description: 'Credit card debug response serialized.' })
      .exactOptional(),
    cc_exp_month: z.string().meta({ description: 'Credit card expiration month.' }).exactOptional(),
    cc_exp_year: z.string().meta({ description: 'Credit card expiration year.' }).exactOptional(),
    cc_last4: z.string().meta({ description: 'Last four digits of the credit card.' }),
    cc_number_enc: z
      .string()
      .meta({ description: 'Encrypted credit card number.' })
      .exactOptional(),
    cc_owner: z.string().meta({ description: 'Credit card number.' }).exactOptional(),
    cc_secure_verify: z
      .string()
      .meta({ description: 'Credit card secure verify.' })
      .exactOptional(),
    cc_ss_issue: z.string().meta({ description: 'Credit card SS issue.' }).exactOptional(),
    cc_ss_start_month: z
      .string()
      .meta({ description: 'Credit card SS start month.' })
      .exactOptional(),
    cc_ss_start_year: z
      .string()
      .meta({ description: 'Credit card SS start year.' })
      .exactOptional(),
    cc_status: z.string().meta({ description: 'Credit card status.' }).exactOptional(),
    cc_status_description: z
      .string()
      .meta({ description: 'Credit card status description.' })
      .exactOptional(),
    cc_trans_id: z.string().meta({ description: 'Credit card transaction ID.' }).exactOptional(),
    cc_type: z.string().meta({ description: 'Credit card type.' }).exactOptional(),
    echeck_account_name: z.string().meta({ description: 'eCheck account name.' }).exactOptional(),
    echeck_account_type: z.string().meta({ description: 'eCheck account type.' }).exactOptional(),
    echeck_bank_name: z.string().meta({ description: 'eCheck bank name.' }).exactOptional(),
    echeck_routing_number: z
      .string()
      .meta({ description: 'eCheck routing number.' })
      .exactOptional(),
    echeck_type: z.string().meta({ description: 'eCheck type.' }).exactOptional(),
    entity_id: z.int().meta({ description: 'Entity ID.' }).exactOptional(),
    extension_attributes: SalesDataOrderPaymentExtensionInterfaceSchema.exactOptional(),
    last_trans_id: z.string().meta({ description: 'Last transaction ID.' }).exactOptional(),
    method: z.string().meta({ description: 'Method.' }),
    parent_id: z.int().meta({ description: 'Parent ID.' }).exactOptional(),
    po_number: z.string().meta({ description: 'PO number.' }).exactOptional(),
    protection_eligibility: z
      .string()
      .meta({ description: 'Protection eligibility.' })
      .exactOptional(),
    quote_payment_id: z.int().meta({ description: 'Quote payment ID.' }).exactOptional(),
    shipping_amount: z.number().meta({ description: 'Shipping amount.' }).exactOptional(),
    shipping_captured: z.number().meta({ description: 'Shipping captured.' }).exactOptional(),
    shipping_refunded: z.number().meta({ description: 'Shipping refunded.' }).exactOptional(),
  })
  .meta({
    description:
      'Order payment interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })

export type SalesDataOrderPaymentInterface = z.infer<typeof SalesDataOrderPaymentInterfaceSchema>

export const SalesDataOrderStatusHistoryExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderStatusHistoryInterface',
  })

export type SalesDataOrderStatusHistoryExtensionInterface = z.infer<
  typeof SalesDataOrderStatusHistoryExtensionInterfaceSchema
>

export const SalesDataOrderStatusHistoryInterfaceSchema = z
  .object({
    comment: z.string().meta({ description: 'Comment.' }),
    created_at: z.string().meta({ description: 'Created-at timestamp.' }).exactOptional(),
    entity_id: z.int().meta({ description: 'Order status history ID.' }).exactOptional(),
    entity_name: z.string().meta({ description: 'Entity name.' }).exactOptional(),
    extension_attributes: SalesDataOrderStatusHistoryExtensionInterfaceSchema.exactOptional(),
    is_customer_notified: z.int().meta({ description: 'Is-customer-notified flag value.' }),
    is_visible_on_front: z.int().meta({ description: 'Is-visible-on-storefront flag value.' }),
    parent_id: z.int().meta({ description: 'Parent ID.' }),
    status: z.string().meta({ description: 'Status.' }).exactOptional(),
  })
  .meta({
    description:
      'Order status history interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })

export type SalesDataOrderStatusHistoryInterface = z.infer<
  typeof SalesDataOrderStatusHistoryInterfaceSchema
>

export const SalesDataOrderInterfaceSchema = z
  .object({
    adjustment_negative: z
      .number()
      .meta({ description: 'Negative adjustment value.' })
      .exactOptional(),
    adjustment_positive: z
      .number()
      .meta({ description: 'Positive adjustment value.' })
      .exactOptional(),
    applied_rule_ids: z.string().meta({ description: 'Applied rule IDs.' }).exactOptional(),
    base_adjustment_negative: z
      .number()
      .meta({ description: 'Base negative adjustment value.' })
      .exactOptional(),
    base_adjustment_positive: z
      .number()
      .meta({ description: 'Base positive adjustment value.' })
      .exactOptional(),
    base_currency_code: z.string().meta({ description: 'Base currency code.' }).exactOptional(),
    base_discount_amount: z.number().meta({ description: 'Base discount amount.' }).exactOptional(),
    base_discount_canceled: z
      .number()
      .meta({ description: 'Base discount canceled.' })
      .exactOptional(),
    base_discount_invoiced: z
      .number()
      .meta({ description: 'Base discount invoiced.' })
      .exactOptional(),
    base_discount_refunded: z
      .number()
      .meta({ description: 'Base discount refunded.' })
      .exactOptional(),
    base_discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Base discount tax compensation amount.' })
      .exactOptional(),
    base_discount_tax_compensation_invoiced: z
      .number()
      .meta({ description: 'Base discount tax compensation invoiced.' })
      .exactOptional(),
    base_discount_tax_compensation_refunded: z
      .number()
      .meta({ description: 'Base discount tax compensation refunded.' })
      .exactOptional(),
    base_grand_total: z.number().meta({ description: 'Base grand total.' }),
    base_shipping_amount: z.number().meta({ description: 'Base shipping amount.' }).exactOptional(),
    base_shipping_canceled: z
      .number()
      .meta({ description: 'Base shipping canceled.' })
      .exactOptional(),
    base_shipping_discount_amount: z
      .number()
      .meta({ description: 'Base shipping discount amount.' })
      .exactOptional(),
    base_shipping_discount_tax_compensation_amnt: z
      .number()
      .meta({ description: 'Base shipping discount tax compensation amount.' })
      .exactOptional(),
    base_shipping_incl_tax: z
      .number()
      .meta({ description: 'Base shipping including tax.' })
      .exactOptional(),
    base_shipping_invoiced: z
      .number()
      .meta({ description: 'Base shipping invoiced.' })
      .exactOptional(),
    base_shipping_refunded: z
      .number()
      .meta({ description: 'Base shipping refunded.' })
      .exactOptional(),
    base_shipping_tax_amount: z
      .number()
      .meta({ description: 'Base shipping tax amount.' })
      .exactOptional(),
    base_shipping_tax_refunded: z
      .number()
      .meta({ description: 'Base shipping tax refunded.' })
      .exactOptional(),
    base_subtotal: z.number().meta({ description: 'Base subtotal.' }).exactOptional(),
    base_subtotal_canceled: z
      .number()
      .meta({ description: 'Base subtotal canceled.' })
      .exactOptional(),
    base_subtotal_incl_tax: z
      .number()
      .meta({ description: 'Base subtotal including tax.' })
      .exactOptional(),
    base_subtotal_invoiced: z
      .number()
      .meta({ description: 'Base subtotal invoiced.' })
      .exactOptional(),
    base_subtotal_refunded: z
      .number()
      .meta({ description: 'Base subtotal refunded.' })
      .exactOptional(),
    base_tax_amount: z.number().meta({ description: 'Base tax amount.' }).exactOptional(),
    base_tax_canceled: z.number().meta({ description: 'Base tax canceled.' }).exactOptional(),
    base_tax_invoiced: z.number().meta({ description: 'Base tax invoiced.' }).exactOptional(),
    base_tax_refunded: z.number().meta({ description: 'Base tax refunded.' }).exactOptional(),
    base_to_global_rate: z.number().meta({ description: 'Base-to-global rate.' }).exactOptional(),
    base_to_order_rate: z.number().meta({ description: 'Base-to-order rate.' }).exactOptional(),
    base_total_canceled: z.number().meta({ description: 'Base total canceled.' }).exactOptional(),
    base_total_due: z.number().meta({ description: 'Base total due.' }).exactOptional(),
    base_total_invoiced: z.number().meta({ description: 'Base total invoiced.' }).exactOptional(),
    base_total_invoiced_cost: z
      .number()
      .meta({ description: 'Base total invoiced cost.' })
      .exactOptional(),
    base_total_offline_refunded: z
      .number()
      .meta({ description: 'Base total offline refunded.' })
      .exactOptional(),
    base_total_online_refunded: z
      .number()
      .meta({ description: 'Base total online refunded.' })
      .exactOptional(),
    base_total_paid: z.number().meta({ description: 'Base total paid.' }).exactOptional(),
    base_total_qty_ordered: z
      .number()
      .meta({ description: 'Base total quantity ordered.' })
      .exactOptional(),
    base_total_refunded: z.number().meta({ description: 'Base total refunded.' }).exactOptional(),
    billing_address: SalesDataOrderAddressInterfaceSchema.exactOptional(),
    billing_address_id: z.int().meta({ description: 'Billing address ID.' }).exactOptional(),
    can_ship_partially: z
      .int()
      .meta({ description: 'Can-ship-partially flag value.' })
      .exactOptional(),
    can_ship_partially_item: z
      .int()
      .meta({ description: 'Can-ship-partially-item flag value.' })
      .exactOptional(),
    coupon_code: z.string().meta({ description: 'Coupon code.' }).exactOptional(),
    created_at: z.string().meta({ description: 'Created-at timestamp.' }).exactOptional(),
    customer_dob: z.string().meta({ description: 'Customer date-of-birth (DOB).' }).exactOptional(),
    customer_email: z.string().meta({ description: 'Customer email address.' }),
    customer_firstname: z.string().meta({ description: 'Customer first name.' }).exactOptional(),
    customer_gender: z.int().meta({ description: 'Customer gender.' }).exactOptional(),
    customer_group_id: z.int().meta({ description: 'Customer group ID.' }).exactOptional(),
    customer_id: z.int().meta({ description: 'Customer ID.' }).exactOptional(),
    customer_is_guest: z
      .int()
      .meta({ description: 'Customer-is-guest flag value.' })
      .exactOptional(),
    customer_lastname: z.string().meta({ description: 'Customer last name.' }).exactOptional(),
    customer_middlename: z.string().meta({ description: 'Customer middle name.' }).exactOptional(),
    customer_note: z.string().meta({ description: 'Customer note.' }).exactOptional(),
    customer_note_notify: z
      .int()
      .meta({ description: 'Customer-note-notify flag value.' })
      .exactOptional(),
    customer_prefix: z.string().meta({ description: 'Customer prefix.' }).exactOptional(),
    customer_suffix: z.string().meta({ description: 'Customer suffix.' }).exactOptional(),
    customer_taxvat: z
      .string()
      .meta({ description: 'Customer value-added tax (VAT).' })
      .exactOptional(),
    discount_amount: z.number().meta({ description: 'Discount amount.' }).exactOptional(),
    discount_canceled: z.number().meta({ description: 'Discount canceled.' }).exactOptional(),
    discount_description: z.string().meta({ description: 'Discount description.' }).exactOptional(),
    discount_invoiced: z.number().meta({ description: 'Discount invoiced.' }).exactOptional(),
    discount_refunded: z
      .number()
      .meta({ description: 'Discount refunded amount.' })
      .exactOptional(),
    discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Discount tax compensation amount.' })
      .exactOptional(),
    discount_tax_compensation_invoiced: z
      .number()
      .meta({ description: 'Discount tax compensation invoiced amount.' })
      .exactOptional(),
    discount_tax_compensation_refunded: z
      .number()
      .meta({ description: 'Discount tax compensation refunded amount.' })
      .exactOptional(),
    edit_increment: z.int().meta({ description: 'Edit increment value.' }).exactOptional(),
    email_sent: z.int().meta({ description: 'Email-sent flag value.' }).exactOptional(),
    entity_id: z.int().meta({ description: 'Order ID.' }).exactOptional(),
    ext_customer_id: z.string().meta({ description: 'External customer ID.' }).exactOptional(),
    ext_order_id: z.string().meta({ description: 'External order ID.' }).exactOptional(),
    extension_attributes: SalesDataOrderExtensionInterfaceSchema.exactOptional(),
    forced_shipment_with_invoice: z
      .int()
      .meta({ description: 'Forced-shipment-with-invoice flag value.' })
      .exactOptional(),
    global_currency_code: z.string().meta({ description: 'Global currency code.' }).exactOptional(),
    grand_total: z.number().meta({ description: 'Grand total.' }),
    hold_before_state: z.string().meta({ description: 'Hold before state.' }).exactOptional(),
    hold_before_status: z.string().meta({ description: 'Hold before status.' }).exactOptional(),
    increment_id: z.string().meta({ description: 'Increment ID.' }).exactOptional(),
    is_virtual: z.int().meta({ description: 'Is-virtual flag value.' }).exactOptional(),
    items: z.array(SalesDataOrderItemInterfaceSchema).meta({ description: 'Array of items.' }),
    order_currency_code: z.string().meta({ description: 'Order currency code.' }).exactOptional(),
    original_increment_id: z
      .string()
      .meta({ description: 'Original increment ID.' })
      .exactOptional(),
    payment: SalesDataOrderPaymentInterfaceSchema.exactOptional(),
    payment_auth_expiration: z
      .int()
      .meta({ description: 'Payment authorization expiration date.' })
      .exactOptional(),
    payment_authorization_amount: z
      .number()
      .meta({ description: 'Payment authorization amount.' })
      .exactOptional(),
    protect_code: z.string().meta({ description: 'Protect code.' }).exactOptional(),
    quote_address_id: z.int().meta({ description: 'Quote address ID.' }).exactOptional(),
    quote_id: z.int().meta({ description: 'Quote ID.' }).exactOptional(),
    relation_child_id: z.string().meta({ description: 'Relation child ID.' }).exactOptional(),
    relation_child_real_id: z
      .string()
      .meta({ description: 'Relation child real ID.' })
      .exactOptional(),
    relation_parent_id: z.string().meta({ description: 'Relation parent ID.' }).exactOptional(),
    relation_parent_real_id: z
      .string()
      .meta({ description: 'Relation parent real ID.' })
      .exactOptional(),
    remote_ip: z.string().meta({ description: 'Remote IP address.' }).exactOptional(),
    shipping_amount: z.number().meta({ description: 'Shipping amount.' }).exactOptional(),
    shipping_canceled: z
      .number()
      .meta({ description: 'Shipping canceled amount.' })
      .exactOptional(),
    shipping_description: z.string().meta({ description: 'Shipping description.' }).exactOptional(),
    shipping_discount_amount: z
      .number()
      .meta({ description: 'Shipping discount amount.' })
      .exactOptional(),
    shipping_discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Shipping discount tax compensation amount.' })
      .exactOptional(),
    shipping_incl_tax: z
      .number()
      .meta({ description: 'Shipping including tax amount.' })
      .exactOptional(),
    shipping_invoiced: z
      .number()
      .meta({ description: 'Shipping invoiced amount.' })
      .exactOptional(),
    shipping_refunded: z
      .number()
      .meta({ description: 'Shipping refunded amount.' })
      .exactOptional(),
    shipping_tax_amount: z.number().meta({ description: 'Shipping tax amount.' }).exactOptional(),
    shipping_tax_refunded: z
      .number()
      .meta({ description: 'Shipping tax refunded amount.' })
      .exactOptional(),
    state: z.string().meta({ description: 'State.' }).exactOptional(),
    status: z.string().meta({ description: 'Status.' }).exactOptional(),
    status_histories: z
      .array(SalesDataOrderStatusHistoryInterfaceSchema)
      .meta({ description: 'Array of status histories.' })
      .exactOptional(),
    store_currency_code: z.string().meta({ description: 'Store currency code.' }).exactOptional(),
    store_id: z.int().meta({ description: 'Store ID.' }).exactOptional(),
    store_name: z.string().meta({ description: 'Store name.' }).exactOptional(),
    store_to_base_rate: z.number().meta({ description: 'Store-to-base rate.' }).exactOptional(),
    store_to_order_rate: z.number().meta({ description: 'Store-to-order rate.' }).exactOptional(),
    subtotal: z.number().meta({ description: 'Subtotal.' }).exactOptional(),
    subtotal_canceled: z
      .number()
      .meta({ description: 'Subtotal canceled amount.' })
      .exactOptional(),
    subtotal_incl_tax: z
      .number()
      .meta({ description: 'Subtotal including tax amount.' })
      .exactOptional(),
    subtotal_invoiced: z
      .number()
      .meta({ description: 'Subtotal invoiced amount.' })
      .exactOptional(),
    subtotal_refunded: z
      .number()
      .meta({ description: 'Subtotal refunded amount.' })
      .exactOptional(),
    tax_amount: z.number().meta({ description: 'Tax amount.' }).exactOptional(),
    tax_canceled: z.number().meta({ description: 'Tax canceled amount.' }).exactOptional(),
    tax_invoiced: z.number().meta({ description: 'Tax invoiced amount.' }).exactOptional(),
    tax_refunded: z.number().meta({ description: 'Tax refunded amount.' }).exactOptional(),
    total_canceled: z.number().meta({ description: 'Total canceled.' }).exactOptional(),
    total_due: z.number().meta({ description: 'Total due.' }).exactOptional(),
    total_invoiced: z.number().meta({ description: 'Total invoiced amount.' }).exactOptional(),
    total_item_count: z.int().meta({ description: 'Total item count.' }).exactOptional(),
    total_offline_refunded: z
      .number()
      .meta({ description: 'Total offline refunded amount.' })
      .exactOptional(),
    total_online_refunded: z
      .number()
      .meta({ description: 'Total online refunded amount.' })
      .exactOptional(),
    total_paid: z.number().meta({ description: 'Total paid.' }).exactOptional(),
    total_qty_ordered: z.number().meta({ description: 'Total quantity ordered.' }).exactOptional(),
    total_refunded: z.number().meta({ description: 'Total amount refunded.' }).exactOptional(),
    updated_at: z.string().meta({ description: 'Updated-at timestamp.' }).exactOptional(),
    weight: z.number().meta({ description: 'Weight.' }).exactOptional(),
    x_forwarded_for: z
      .string()
      .meta({ description: 'X-Forwarded-For field value.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Order interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })

export type SalesDataOrderInterface = z.infer<typeof SalesDataOrderInterfaceSchema>

export const SalesDataInvoiceExtensionInterfaceSchema = z
  .object({
    base_customer_balance_amount: z.number().exactOptional(),
    base_gift_cards_amount: z.number().exactOptional(),
    customer_balance_amount: z.number().exactOptional(),
    gift_cards_amount: z.number().exactOptional(),
    gw_base_price: z.string().exactOptional(),
    gw_base_tax_amount: z.string().exactOptional(),
    gw_card_base_price: z.string().exactOptional(),
    gw_card_base_tax_amount: z.string().exactOptional(),
    gw_card_price: z.string().exactOptional(),
    gw_card_tax_amount: z.string().exactOptional(),
    gw_items_base_price: z.string().exactOptional(),
    gw_items_base_tax_amount: z.string().exactOptional(),
    gw_items_price: z.string().exactOptional(),
    gw_items_tax_amount: z.string().exactOptional(),
    gw_price: z.string().exactOptional(),
    gw_tax_amount: z.string().exactOptional(),
    vertex_tax_calculation_billing_address: SalesDataOrderAddressInterfaceSchema.exactOptional(),
    vertex_tax_calculation_order: SalesDataOrderInterfaceSchema.exactOptional(),
    vertex_tax_calculation_shipping_address: SalesDataOrderAddressInterfaceSchema.exactOptional(),
  })
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceInterface',
  })

export type SalesDataInvoiceExtensionInterface = z.infer<
  typeof SalesDataInvoiceExtensionInterfaceSchema
>

export const SalesDataInvoiceItemExtensionInterfaceSchema = z
  .object({
    invoice_text_codes: z.array(z.string()).exactOptional(),
    tax_codes: z.array(z.string()).exactOptional(),
    vertex_tax_codes: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemInterface',
  })

export type SalesDataInvoiceItemExtensionInterface = z.infer<
  typeof SalesDataInvoiceItemExtensionInterfaceSchema
>

export const SalesDataInvoiceItemInterfaceSchema = z
  .object({
    additional_data: z.string().meta({ description: 'Additional data.' }).exactOptional(),
    base_cost: z.number().meta({ description: 'Base cost.' }).exactOptional(),
    base_discount_amount: z.number().meta({ description: 'Base discount amount.' }).exactOptional(),
    base_discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Base discount tax compensation amount.' })
      .exactOptional(),
    base_price: z.number().meta({ description: 'Base price.' }).exactOptional(),
    base_price_incl_tax: z
      .number()
      .meta({ description: 'Base price including tax.' })
      .exactOptional(),
    base_row_total: z.number().meta({ description: 'Base row total.' }).exactOptional(),
    base_row_total_incl_tax: z
      .number()
      .meta({ description: 'Base row total including tax.' })
      .exactOptional(),
    base_tax_amount: z.number().meta({ description: 'Base tax amount.' }).exactOptional(),
    description: z.string().meta({ description: 'Description.' }).exactOptional(),
    discount_amount: z.number().meta({ description: 'Discount amount.' }).exactOptional(),
    discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Discount tax compensation amount.' })
      .exactOptional(),
    entity_id: z.int().meta({ description: 'Invoice item ID.' }).exactOptional(),
    extension_attributes: SalesDataInvoiceItemExtensionInterfaceSchema.exactOptional(),
    name: z.string().meta({ description: 'Name.' }).exactOptional(),
    order_item_id: z.int().meta({ description: 'Order item ID.' }),
    parent_id: z.int().meta({ description: 'Parent ID.' }).exactOptional(),
    price: z.number().meta({ description: 'Price.' }).exactOptional(),
    price_incl_tax: z.number().meta({ description: 'Price including tax.' }).exactOptional(),
    product_id: z.int().meta({ description: 'Product ID.' }).exactOptional(),
    qty: z.number().meta({ description: 'Quantity.' }),
    row_total: z.number().meta({ description: 'Row total.' }).exactOptional(),
    row_total_incl_tax: z
      .number()
      .meta({ description: 'Row total including tax.' })
      .exactOptional(),
    sku: z.string().meta({ description: 'SKU.' }),
    tax_amount: z.number().meta({ description: 'Tax amount.' }).exactOptional(),
  })
  .meta({
    description:
      'Invoice item interface. An invoice is a record of the receipt of payment for an order. An invoice item is a purchased item in an invoice.',
  })

export type SalesDataInvoiceItemInterface = z.infer<typeof SalesDataInvoiceItemInterfaceSchema>

export const SalesDataInvoiceInterfaceSchema = z
  .object({
    base_currency_code: z.string().meta({ description: 'Base currency code.' }).exactOptional(),
    base_discount_amount: z.number().meta({ description: 'Base discount amount.' }).exactOptional(),
    base_discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Base discount tax compensation amount.' })
      .exactOptional(),
    base_grand_total: z.number().meta({ description: 'Base grand total.' }).exactOptional(),
    base_shipping_amount: z.number().meta({ description: 'Base shipping amount.' }).exactOptional(),
    base_shipping_discount_tax_compensation_amnt: z
      .number()
      .meta({ description: 'Base shipping discount tax compensation amount.' })
      .exactOptional(),
    base_shipping_incl_tax: z
      .number()
      .meta({ description: 'Base shipping including tax.' })
      .exactOptional(),
    base_shipping_tax_amount: z
      .number()
      .meta({ description: 'Base shipping tax amount.' })
      .exactOptional(),
    base_subtotal: z.number().meta({ description: 'Base subtotal.' }).exactOptional(),
    base_subtotal_incl_tax: z
      .number()
      .meta({ description: 'Base subtotal including tax.' })
      .exactOptional(),
    base_tax_amount: z.number().meta({ description: 'Base tax amount.' }).exactOptional(),
    base_to_global_rate: z.number().meta({ description: 'Base-to-global rate.' }).exactOptional(),
    base_to_order_rate: z.number().meta({ description: 'Base-to-order rate.' }).exactOptional(),
    base_total_refunded: z.number().meta({ description: 'Base total refunded.' }).exactOptional(),
    billing_address_id: z.int().meta({ description: 'Billing address ID.' }).exactOptional(),
    can_void_flag: z.int().meta({ description: 'Can void flag value.' }).exactOptional(),
    comments: z
      .array(SalesDataInvoiceCommentInterfaceSchema)
      .meta({ description: 'Array of any invoice comments. Otherwise, null.' })
      .exactOptional(),
    created_at: z.string().meta({ description: 'Created-at timestamp.' }).exactOptional(),
    discount_amount: z.number().meta({ description: 'Discount amount.' }).exactOptional(),
    discount_description: z.string().meta({ description: 'Discount description.' }).exactOptional(),
    discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Discount tax compensation amount.' })
      .exactOptional(),
    email_sent: z.int().meta({ description: 'Email-sent flag value.' }).exactOptional(),
    entity_id: z.int().meta({ description: 'Invoice ID.' }).exactOptional(),
    extension_attributes: SalesDataInvoiceExtensionInterfaceSchema.exactOptional(),
    global_currency_code: z.string().meta({ description: 'Global currency code.' }).exactOptional(),
    grand_total: z.number().meta({ description: 'Grand total.' }).exactOptional(),
    increment_id: z.string().meta({ description: 'Increment ID.' }).exactOptional(),
    is_used_for_refund: z
      .int()
      .meta({ description: 'Is-used-for-refund flag value.' })
      .exactOptional(),
    items: z
      .array(SalesDataInvoiceItemInterfaceSchema)
      .meta({ description: 'Array of invoice items.' }),
    order_currency_code: z.string().meta({ description: 'Order currency code.' }).exactOptional(),
    order_id: z.int().meta({ description: 'Order ID.' }),
    shipping_address_id: z.int().meta({ description: 'Shipping address ID.' }).exactOptional(),
    shipping_amount: z.number().meta({ description: 'Shipping amount.' }).exactOptional(),
    shipping_discount_tax_compensation_amount: z
      .number()
      .meta({ description: 'Shipping discount tax compensation amount.' })
      .exactOptional(),
    shipping_incl_tax: z.number().meta({ description: 'Shipping including tax.' }).exactOptional(),
    shipping_tax_amount: z.number().meta({ description: 'Shipping tax amount.' }).exactOptional(),
    state: z.int().meta({ description: 'State.' }).exactOptional(),
    store_currency_code: z.string().meta({ description: 'Store currency code.' }).exactOptional(),
    store_id: z.int().meta({ description: 'Store ID.' }).exactOptional(),
    store_to_base_rate: z.number().meta({ description: 'Store-to-base rate.' }).exactOptional(),
    store_to_order_rate: z.number().meta({ description: 'Store-to-order rate.' }).exactOptional(),
    subtotal: z.number().meta({ description: 'Subtotal.' }).exactOptional(),
    subtotal_incl_tax: z.number().meta({ description: 'Subtotal including tax.' }).exactOptional(),
    tax_amount: z.number().meta({ description: 'Tax amount.' }).exactOptional(),
    total_qty: z.number().meta({ description: 'Total quantity.' }),
    transaction_id: z.string().meta({ description: 'Transaction ID.' }).exactOptional(),
    updated_at: z.string().meta({ description: 'Updated-at timestamp.' }).exactOptional(),
  })
  .meta({
    description:
      'Invoice interface. An invoice is a record of the receipt of payment for an order.',
  })

export type SalesDataInvoiceInterface = z.infer<typeof SalesDataInvoiceInterfaceSchema>

export const SalesDataInvoiceItemCreationExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemCreationInterface',
  })

export type SalesDataInvoiceItemCreationExtensionInterface = z.infer<
  typeof SalesDataInvoiceItemCreationExtensionInterfaceSchema
>

export const SalesDataInvoiceItemCreationInterfaceSchema = z
  .object({
    extension_attributes: SalesDataInvoiceItemCreationExtensionInterfaceSchema.exactOptional(),
    order_item_id: z.int().meta({ description: 'Order item ID.' }),
    qty: z.number().meta({ description: 'Quantity.' }),
  })
  .meta({
    description: 'Input argument for invoice creation Interface InvoiceItemCreationInterface',
  })

export type SalesDataInvoiceItemCreationInterface = z.infer<
  typeof SalesDataInvoiceItemCreationInterfaceSchema
>

export const SalesDataInvoiceSearchResultInterfaceSchema = z
  .object({
    items: z
      .array(SalesDataInvoiceInterfaceSchema)
      .meta({ description: 'Array of collection items.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({
    description:
      'Invoice search result interface. An invoice is a record of the receipt of payment for an order.',
  })

export type SalesDataInvoiceSearchResultInterface = z.infer<
  typeof SalesDataInvoiceSearchResultInterfaceSchema
>

export const SalesDataOrderItemSearchResultInterfaceSchema = z
  .object({
    items: z
      .array(SalesDataOrderItemInterfaceSchema)
      .meta({ description: 'Array of collection items.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({
    description:
      'Order item search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })

export type SalesDataOrderItemSearchResultInterface = z.infer<
  typeof SalesDataOrderItemSearchResultInterfaceSchema
>

export const SalesDataOrderSearchResultInterfaceSchema = z
  .object({
    items: z
      .array(SalesDataOrderInterfaceSchema)
      .meta({ description: 'Array of collection items.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({
    description:
      'Order search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })

export type SalesDataOrderSearchResultInterface = z.infer<
  typeof SalesDataOrderSearchResultInterfaceSchema
>

export const SalesDataOrderStatusHistorySearchResultInterfaceSchema = z
  .object({
    items: z
      .array(SalesDataOrderStatusHistoryInterfaceSchema)
      .meta({ description: 'Array of collection items.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({
    description:
      'Order status history search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })

export type SalesDataOrderStatusHistorySearchResultInterface = z.infer<
  typeof SalesDataOrderStatusHistorySearchResultInterfaceSchema
>

export const SalesDataShipmentCommentCreationExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentCreationInterface',
  })

export type SalesDataShipmentCommentCreationExtensionInterface = z.infer<
  typeof SalesDataShipmentCommentCreationExtensionInterfaceSchema
>

export const SalesDataShipmentCommentCreationInterfaceSchema = z
  .object({
    comment: z.string().meta({ description: 'Comment.' }),
    extension_attributes: SalesDataShipmentCommentCreationExtensionInterfaceSchema.exactOptional(),
    is_visible_on_front: z.int().meta({ description: 'Is-visible-on-storefront flag value.' }),
  })
  .meta({ description: 'Interface ShipmentCommentCreationInterface' })

export type SalesDataShipmentCommentCreationInterface = z.infer<
  typeof SalesDataShipmentCommentCreationInterfaceSchema
>

export const SalesDataShipmentCommentExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentInterface',
  })

export type SalesDataShipmentCommentExtensionInterface = z.infer<
  typeof SalesDataShipmentCommentExtensionInterfaceSchema
>

export const SalesDataShipmentCommentInterfaceSchema = z
  .object({
    comment: z.string().meta({ description: 'Comment.' }),
    created_at: z.string().meta({ description: 'Created-at timestamp.' }).exactOptional(),
    entity_id: z.int().meta({ description: 'Invoice ID.' }).exactOptional(),
    extension_attributes: SalesDataShipmentCommentExtensionInterfaceSchema.exactOptional(),
    is_customer_notified: z.int().meta({ description: 'Is-customer-notified flag value.' }),
    is_visible_on_front: z.int().meta({ description: 'Is-visible-on-storefront flag value.' }),
    parent_id: z.int().meta({ description: 'Parent ID.' }),
  })
  .meta({
    description:
      'Shipment comment interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A shipment document can contain comments.',
  })

export type SalesDataShipmentCommentInterface = z.infer<
  typeof SalesDataShipmentCommentInterfaceSchema
>

export const SalesDataShipmentCommentSearchResultInterfaceSchema = z
  .object({
    items: z
      .array(SalesDataShipmentCommentInterfaceSchema)
      .meta({ description: 'Array of collection items.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({
    description:
      'Shipment comment search result interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A shipment document can contain comments.',
  })

export type SalesDataShipmentCommentSearchResultInterface = z.infer<
  typeof SalesDataShipmentCommentSearchResultInterfaceSchema
>

export const SalesDataShipmentCreationArgumentsExtensionInterfaceSchema = z
  .object({
    ext_location_id: z.string().exactOptional(),
    ext_return_shipment_id: z.string().exactOptional(),
    ext_shipment_id: z.string().exactOptional(),
    ext_tracking_reference: z.string().exactOptional(),
    ext_tracking_url: z.string().exactOptional(),
    shipping_label: z.string().exactOptional(),
  })
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCreationArgumentsInterface',
  })

export type SalesDataShipmentCreationArgumentsExtensionInterface = z.infer<
  typeof SalesDataShipmentCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataShipmentCreationArgumentsInterfaceSchema = z
  .object({
    extension_attributes:
      SalesDataShipmentCreationArgumentsExtensionInterfaceSchema.exactOptional(),
  })
  .meta({ description: 'Interface for creation arguments for Shipment.' })

export type SalesDataShipmentCreationArgumentsInterface = z.infer<
  typeof SalesDataShipmentCreationArgumentsInterfaceSchema
>

export const SalesDataShipmentExtensionInterfaceSchema = z
  .object({
    ext_location_id: z.string().exactOptional(),
    ext_return_shipment_id: z.string().exactOptional(),
    ext_shipment_id: z.string().exactOptional(),
    ext_tracking_reference: z.string().exactOptional(),
    ext_tracking_url: z.string().exactOptional(),
  })
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentInterface',
  })

export type SalesDataShipmentExtensionInterface = z.infer<
  typeof SalesDataShipmentExtensionInterfaceSchema
>

export const SalesDataShipmentItemExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemInterface',
  })

export type SalesDataShipmentItemExtensionInterface = z.infer<
  typeof SalesDataShipmentItemExtensionInterfaceSchema
>

export const SalesDataShipmentItemInterfaceSchema = z
  .object({
    additional_data: z.string().meta({ description: 'Additional data.' }).exactOptional(),
    description: z.string().meta({ description: 'Description.' }).exactOptional(),
    entity_id: z.int().meta({ description: 'Shipment item ID.' }).exactOptional(),
    extension_attributes: SalesDataShipmentItemExtensionInterfaceSchema.exactOptional(),
    name: z.string().meta({ description: 'Name.' }).exactOptional(),
    order_item_id: z.int().meta({ description: 'Order item ID.' }),
    parent_id: z.int().meta({ description: 'Parent ID.' }).exactOptional(),
    price: z.number().meta({ description: 'Price.' }).exactOptional(),
    product_id: z.int().meta({ description: 'Product ID.' }).exactOptional(),
    qty: z.number().meta({ description: 'Quantity.' }),
    row_total: z.number().meta({ description: 'Row total.' }).exactOptional(),
    sku: z.string().meta({ description: 'SKU.' }).exactOptional(),
    weight: z.number().meta({ description: 'Weight.' }).exactOptional(),
  })
  .meta({
    description:
      'Shipment item interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A product is an item in a shipment.',
  })

export type SalesDataShipmentItemInterface = z.infer<typeof SalesDataShipmentItemInterfaceSchema>

export const SalesDataShipmentPackageExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageInterface',
  })

export type SalesDataShipmentPackageExtensionInterface = z.infer<
  typeof SalesDataShipmentPackageExtensionInterfaceSchema
>

export const SalesDataShipmentPackageInterfaceSchema = z
  .object({
    extension_attributes: SalesDataShipmentPackageExtensionInterfaceSchema.exactOptional(),
  })
  .meta({
    description:
      'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  })

export type SalesDataShipmentPackageInterface = z.infer<
  typeof SalesDataShipmentPackageInterfaceSchema
>

export const SalesDataShipmentTrackExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackInterface',
  })

export type SalesDataShipmentTrackExtensionInterface = z.infer<
  typeof SalesDataShipmentTrackExtensionInterfaceSchema
>

export const SalesDataShipmentTrackInterfaceSchema = z
  .object({
    carrier_code: z.string().meta({ description: 'Carrier code.' }),
    created_at: z.string().meta({ description: 'Created-at timestamp.' }).exactOptional(),
    description: z.string().meta({ description: 'Description.' }),
    entity_id: z.int().meta({ description: 'Shipment package ID.' }).exactOptional(),
    extension_attributes: SalesDataShipmentTrackExtensionInterfaceSchema.exactOptional(),
    order_id: z.int().meta({ description: 'The order_id for the shipment package.' }),
    parent_id: z.int().meta({ description: 'Parent ID.' }),
    qty: z.number().meta({ description: 'Quantity.' }),
    title: z.string().meta({ description: 'Title.' }),
    track_number: z.string().meta({ description: 'Track number.' }),
    updated_at: z.string().meta({ description: 'Updated-at timestamp.' }).exactOptional(),
    weight: z.number().meta({ description: 'Weight.' }),
  })
  .meta({
    description:
      'Shipment track interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. Merchants and customers can track shipments.',
  })

export type SalesDataShipmentTrackInterface = z.infer<typeof SalesDataShipmentTrackInterfaceSchema>

export const SalesDataShipmentInterfaceSchema = z
  .object({
    billing_address_id: z.int().meta({ description: 'Billing address ID.' }).exactOptional(),
    comments: z
      .array(SalesDataShipmentCommentInterfaceSchema)
      .meta({ description: 'Array of comments.' }),
    created_at: z.string().meta({ description: 'Created-at timestamp.' }).exactOptional(),
    customer_id: z.int().meta({ description: 'Customer ID.' }).exactOptional(),
    email_sent: z.int().meta({ description: 'Email-sent flag value.' }).exactOptional(),
    entity_id: z.int().meta({ description: 'Shipment ID.' }).exactOptional(),
    extension_attributes: SalesDataShipmentExtensionInterfaceSchema.exactOptional(),
    increment_id: z.string().meta({ description: 'Increment ID.' }).exactOptional(),
    items: z.array(SalesDataShipmentItemInterfaceSchema).meta({ description: 'Array of items.' }),
    order_id: z.int().meta({ description: 'Order ID.' }),
    packages: z
      .array(SalesDataShipmentPackageInterfaceSchema)
      .meta({ description: 'Array of packages, if any. Otherwise, null.' })
      .exactOptional(),
    shipment_status: z.int().meta({ description: 'Shipment status.' }).exactOptional(),
    shipping_address_id: z.int().meta({ description: 'Shipping address ID.' }).exactOptional(),
    shipping_label: z.string().meta({ description: 'Shipping label.' }).exactOptional(),
    store_id: z.int().meta({ description: 'Store ID.' }).exactOptional(),
    total_qty: z.number().meta({ description: 'Total quantity.' }).exactOptional(),
    total_weight: z.number().meta({ description: 'Total weight.' }).exactOptional(),
    tracks: z
      .array(SalesDataShipmentTrackInterfaceSchema)
      .meta({ description: 'Array of tracks.' }),
    updated_at: z.string().meta({ description: 'Updated-at timestamp.' }).exactOptional(),
  })
  .meta({
    description:
      'Shipment interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  })

export type SalesDataShipmentInterface = z.infer<typeof SalesDataShipmentInterfaceSchema>

export const SalesDataShipmentItemCreationExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemCreationInterface',
  })

export type SalesDataShipmentItemCreationExtensionInterface = z.infer<
  typeof SalesDataShipmentItemCreationExtensionInterfaceSchema
>

export const SalesDataShipmentItemCreationInterfaceSchema = z
  .object({
    extension_attributes: SalesDataShipmentItemCreationExtensionInterfaceSchema.exactOptional(),
    order_item_id: z.int().meta({ description: 'Order item ID.' }),
    qty: z.number().meta({ description: 'Quantity.' }),
  })
  .meta({
    description:
      'Input argument for shipment item creation Interface ShipmentItemCreationInterface',
  })

export type SalesDataShipmentItemCreationInterface = z.infer<
  typeof SalesDataShipmentItemCreationInterfaceSchema
>

export const SalesDataShipmentPackageCreationExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageCreationInterface',
  })

export type SalesDataShipmentPackageCreationExtensionInterface = z.infer<
  typeof SalesDataShipmentPackageCreationExtensionInterfaceSchema
>

export const SalesDataShipmentPackageCreationInterfaceSchema = z
  .object({
    extension_attributes: SalesDataShipmentPackageCreationExtensionInterfaceSchema.exactOptional(),
  })
  .meta({
    description:
      'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  })

export type SalesDataShipmentPackageCreationInterface = z.infer<
  typeof SalesDataShipmentPackageCreationInterfaceSchema
>

export const SalesDataShipmentSearchResultInterfaceSchema = z
  .object({
    items: z
      .array(SalesDataShipmentInterfaceSchema)
      .meta({ description: 'Array of collection items.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({
    description:
      'Shipment search result interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  })

export type SalesDataShipmentSearchResultInterface = z.infer<
  typeof SalesDataShipmentSearchResultInterfaceSchema
>

export const SalesDataShipmentTrackCreationExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackCreationInterface',
  })

export type SalesDataShipmentTrackCreationExtensionInterface = z.infer<
  typeof SalesDataShipmentTrackCreationExtensionInterfaceSchema
>

export const SalesDataShipmentTrackCreationInterfaceSchema = z
  .object({
    carrier_code: z.string().meta({ description: 'Carrier code.' }),
    extension_attributes: SalesDataShipmentTrackCreationExtensionInterfaceSchema.exactOptional(),
    title: z.string().meta({ description: 'Title.' }),
    track_number: z.string().meta({ description: 'Track number.' }),
  })
  .meta({ description: 'Shipment Track Creation interface.' })

export type SalesDataShipmentTrackCreationInterface = z.infer<
  typeof SalesDataShipmentTrackCreationInterfaceSchema
>

export const SalesDataTransactionExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TransactionInterface',
  })

export type SalesDataTransactionExtensionInterface = z.infer<
  typeof SalesDataTransactionExtensionInterfaceSchema
>

type SalesDataTransactionInterfaceType = {
  additional_information?: string[]
  child_transactions: SalesDataTransactionInterfaceType[]
  created_at: string
  extension_attributes?: z.infer<typeof SalesDataTransactionExtensionInterfaceSchema>
  is_closed: number
  order_id: number
  parent_id?: number
  parent_txn_id: string
  payment_id: number
  transaction_id: number
  txn_id: string
  txn_type: string
}

export const SalesDataTransactionInterfaceSchema: z.ZodType<SalesDataTransactionInterfaceType> = z
  .object({
    additional_information: z
      .array(z.string())
      .meta({ description: 'Array of additional information. Otherwise, null.' })
      .exactOptional(),
    child_transactions: z
      .array(z.lazy(() => SalesDataTransactionInterfaceSchema))
      .meta({ description: 'Array of child transactions.' }),
    created_at: z.string().meta({ description: 'Created-at timestamp.' }),
    extension_attributes: SalesDataTransactionExtensionInterfaceSchema.exactOptional(),
    is_closed: z.int().meta({ description: 'Is-closed flag value.' }),
    order_id: z.int().meta({ description: 'Order ID.' }),
    parent_id: z
      .int()
      .meta({ description: 'The parent ID for the transaction. Otherwise, null.' })
      .exactOptional(),
    parent_txn_id: z.string().meta({ description: 'Parent transaction business ID.' }),
    payment_id: z.int().meta({ description: 'Payment ID.' }),
    transaction_id: z.int().meta({ description: 'Transaction ID.' }),
    txn_id: z.string().meta({ description: 'Transaction business ID.' }),
    txn_type: z.string().meta({ description: 'Transaction type.' }),
  })
  .meta({
    description:
      'Transaction interface. A transaction is an interaction between a merchant and a customer such as a purchase, a credit, a refund, and so on.',
  })

export type SalesDataTransactionInterface = z.infer<typeof SalesDataTransactionInterfaceSchema>

export const SalesDataTransactionSearchResultInterfaceSchema = z
  .object({
    items: z
      .array(SalesDataTransactionInterfaceSchema)
      .meta({ description: 'Array of collection items.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({
    description:
      'Transaction search result interface. A transaction is an interaction between a merchant and a customer such as a purchase, a credit, a refund, and so on.',
  })

export type SalesDataTransactionSearchResultInterface = z.infer<
  typeof SalesDataTransactionSearchResultInterfaceSchema
>

export const SalesRuleDataConditionExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\ConditionInterface',
  })

export type SalesRuleDataConditionExtensionInterface = z.infer<
  typeof SalesRuleDataConditionExtensionInterfaceSchema
>

type SalesRuleDataConditionInterfaceType = {
  aggregator_type?: string
  attribute_name?: string
  condition_type: string
  conditions?: SalesRuleDataConditionInterfaceType[]
  extension_attributes?: z.infer<typeof SalesRuleDataConditionExtensionInterfaceSchema>
  operator: string
  value: string
}

export const SalesRuleDataConditionInterfaceSchema: z.ZodType<SalesRuleDataConditionInterfaceType> =
  z
    .object({
      aggregator_type: z.string().meta({ description: 'The aggregator type' }).exactOptional(),
      attribute_name: z
        .string()
        .meta({ description: 'The attribute name of the condition' })
        .exactOptional(),
      condition_type: z.string().meta({ description: 'Condition type' }),
      conditions: z
        .array(z.lazy(() => SalesRuleDataConditionInterfaceSchema))
        .meta({ description: 'List of conditions' })
        .exactOptional(),
      extension_attributes: SalesRuleDataConditionExtensionInterfaceSchema.exactOptional(),
      operator: z.string().meta({ description: 'The operator of the condition' }),
      value: z.string().meta({ description: 'The value of the condition' }),
    })
    .meta({ description: 'Interface ConditionInterface' })

export type SalesRuleDataConditionInterface = z.infer<typeof SalesRuleDataConditionInterfaceSchema>

export const SalesRuleDataCouponExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponInterface',
  })

export type SalesRuleDataCouponExtensionInterface = z.infer<
  typeof SalesRuleDataCouponExtensionInterfaceSchema
>

export const SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponGenerationSpecInterface',
  })

export type SalesRuleDataCouponGenerationSpecExtensionInterface = z.infer<
  typeof SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema
>

export const SalesRuleDataCouponGenerationSpecInterfaceSchema = z
  .object({
    delimiter: z.string().meta({ description: 'The delimiter' }).exactOptional(),
    delimiter_at_every: z
      .int()
      .meta({ description: 'The spacing where the delimiter should exist' })
      .exactOptional(),
    extension_attributes: SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema.exactOptional(),
    format: z.string().meta({ description: 'Format of generated coupon code' }),
    length: z.int().meta({ description: 'Length of coupon code' }),
    prefix: z.string().meta({ description: 'The prefix' }).exactOptional(),
    quantity: z.int().meta({ description: 'Of coupons to generate' }),
    rule_id: z.int().meta({ description: 'The id of the rule associated with the coupon' }),
    suffix: z.string().meta({ description: 'The suffix' }).exactOptional(),
  })
  .meta({ description: 'CouponGenerationSpecInterface' })

export type SalesRuleDataCouponGenerationSpecInterface = z.infer<
  typeof SalesRuleDataCouponGenerationSpecInterfaceSchema
>

export const SalesRuleDataCouponInterfaceSchema = z
  .object({
    code: z.string().meta({ description: 'Coupon code' }).exactOptional(),
    coupon_id: z.int().meta({ description: 'Coupon id' }).exactOptional(),
    created_at: z.string().meta({ description: 'When the coupon is created' }).exactOptional(),
    expiration_date: z.string().meta({ description: 'Expiration date' }).exactOptional(),
    extension_attributes: SalesRuleDataCouponExtensionInterfaceSchema.exactOptional(),
    is_primary: z
      .boolean()
      .meta({ description: "The coupon is primary coupon for the rule that it's associated with" }),
    rule_id: z.int().meta({ description: 'The id of the rule associated with the coupon' }),
    times_used: z.int().meta({ description: 'The number of times the coupon has been used' }),
    type: z.int().meta({ description: 'Of coupon' }).exactOptional(),
    usage_limit: z.int().meta({ description: 'Usage limit' }).exactOptional(),
    usage_per_customer: z.int().meta({ description: 'Usage limit per customer' }).exactOptional(),
  })
  .meta({ description: 'Interface CouponInterface' })

export type SalesRuleDataCouponInterface = z.infer<typeof SalesRuleDataCouponInterfaceSchema>

export const SalesRuleDataCouponMassDeleteResultInterfaceSchema = z
  .object({
    failed_items: z.array(z.string()).meta({ description: 'List of failed items.' }),
    missing_items: z.array(z.string()).meta({ description: 'List of missing items.' }),
  })
  .meta({ description: 'Coupon mass delete results interface.' })

export type SalesRuleDataCouponMassDeleteResultInterface = z.infer<
  typeof SalesRuleDataCouponMassDeleteResultInterfaceSchema
>

export const SalesRuleDataCouponSearchResultInterfaceSchema = z
  .object({
    items: z.array(SalesRuleDataCouponInterfaceSchema).meta({ description: 'Rules.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: '' })

export type SalesRuleDataCouponSearchResultInterface = z.infer<
  typeof SalesRuleDataCouponSearchResultInterfaceSchema
>

export const SalesRuleDataRuleExtensionInterfaceSchema = z
  .object({ reward_points_delta: z.int().exactOptional() })
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleInterface',
  })

export type SalesRuleDataRuleExtensionInterface = z.infer<
  typeof SalesRuleDataRuleExtensionInterfaceSchema
>

export const SalesRuleDataRuleLabelExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleLabelInterface',
  })

export type SalesRuleDataRuleLabelExtensionInterface = z.infer<
  typeof SalesRuleDataRuleLabelExtensionInterfaceSchema
>

export const SalesRuleDataRuleLabelInterfaceSchema = z
  .object({
    extension_attributes: SalesRuleDataRuleLabelExtensionInterfaceSchema.exactOptional(),
    store_id: z.int().meta({ description: 'StoreId' }),
    store_label: z.string().meta({ description: 'The label for the store' }),
  })
  .meta({ description: 'Interface RuleLabelInterface' })

export type SalesRuleDataRuleLabelInterface = z.infer<typeof SalesRuleDataRuleLabelInterfaceSchema>

export const SalesRuleDataRuleInterfaceSchema = z
  .object({
    action_condition: SalesRuleDataConditionInterfaceSchema.exactOptional(),
    apply_to_shipping: z.boolean().meta({ description: 'The rule applies to shipping' }),
    condition: SalesRuleDataConditionInterfaceSchema.exactOptional(),
    coupon_type: z.string().meta({ description: 'Coupon type' }),
    customer_group_ids: z
      .array(z.int())
      .meta({ description: 'Ids of customer groups that the rule applies to' }),
    description: z.string().meta({ description: 'Description' }).exactOptional(),
    discount_amount: z.number().meta({ description: 'Discount amount' }),
    discount_qty: z
      .number()
      .meta({ description: 'Maximum qty discount is applied' })
      .exactOptional(),
    discount_step: z.int().meta({ description: 'Discount step' }),
    extension_attributes: SalesRuleDataRuleExtensionInterfaceSchema.exactOptional(),
    from_date: z
      .string()
      .meta({ description: 'The start date when the coupon is active' })
      .exactOptional(),
    is_active: z.boolean().meta({ description: 'The coupon is active' }),
    is_advanced: z.boolean().meta({ description: 'Is this field needed' }),
    is_rss: z.boolean().meta({ description: 'Whether the rule is in RSS' }),
    name: z.string().meta({ description: 'Rule name' }).exactOptional(),
    product_ids: z.array(z.int()).meta({ description: 'Product ids' }).exactOptional(),
    rule_id: z.int().meta({ description: 'Rule id' }).exactOptional(),
    simple_action: z.string().meta({ description: 'Simple action of the rule' }).exactOptional(),
    simple_free_shipping: z
      .string()
      .meta({ description: 'To grant free shipping' })
      .exactOptional(),
    sort_order: z.int().meta({ description: 'Sort order' }),
    stop_rules_processing: z.boolean().meta({ description: 'To stop rule processing' }),
    store_labels: z
      .array(SalesRuleDataRuleLabelInterfaceSchema)
      .meta({ description: 'Display label' })
      .exactOptional(),
    times_used: z.int().meta({ description: 'How many times the rule has been used' }),
    to_date: z
      .string()
      .meta({ description: 'The end date when the coupon is active' })
      .exactOptional(),
    use_auto_generation: z.boolean().meta({ description: 'To auto generate coupon' }),
    uses_per_coupon: z.int().meta({ description: 'Limit of uses per coupon' }),
    uses_per_customer: z.int().meta({ description: 'Number of uses per customer' }),
    website_ids: z.array(z.int()).meta({ description: 'A list of websites the rule applies to' }),
  })
  .meta({ description: 'Interface RuleInterface' })

export type SalesRuleDataRuleInterface = z.infer<typeof SalesRuleDataRuleInterfaceSchema>

export const SalesRuleDataRuleSearchResultInterfaceSchema = z
  .object({
    items: z.array(SalesRuleDataRuleInterfaceSchema).meta({ description: 'Rules.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: '' })

export type SalesRuleDataRuleSearchResultInterface = z.infer<
  typeof SalesRuleDataRuleSearchResultInterfaceSchema
>

export const SharedCatalogDataSharedCatalogInterfaceSchema = z
  .object({
    created_at: z.string().meta({ description: 'Created time for Shared Catalog.' }),
    created_by: z.int().meta({ description: 'Admin id for Shared Catalog.' }),
    customer_group_id: z.int().meta({ description: 'Customer Group Id.' }),
    description: z.string().meta({ description: 'Shared Catalog description.' }),
    id: z.int().meta({ description: 'ID.' }).exactOptional(),
    name: z.string().meta({ description: 'Shared Catalog name.' }),
    store_id: z.int().meta({ description: 'Store id for Shared Catalog.' }),
    tax_class_id: z.int().meta({ description: 'Tax class id.' }),
    type: z.int().meta({ description: 'Shared Catalog type.' }),
  })
  .meta({ description: 'SharedCatalogInterface interface.' })

export type SharedCatalogDataSharedCatalogInterface = z.infer<
  typeof SharedCatalogDataSharedCatalogInterfaceSchema
>

export const SharedCatalogDataSearchResultsInterfaceSchema = z
  .object({
    items: z
      .array(SharedCatalogDataSharedCatalogInterfaceSchema)
      .meta({ description: 'Shared Catalog list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface for Shared Catalog search results.' })

export type SharedCatalogDataSearchResultsInterface = z.infer<
  typeof SharedCatalogDataSearchResultsInterfaceSchema
>

export const StoreDataGroupExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\GroupInterface',
  })

export type StoreDataGroupExtensionInterface = z.infer<
  typeof StoreDataGroupExtensionInterfaceSchema
>

export const StoreDataGroupInterfaceSchema = z
  .object({
    code: z.string().meta({ description: 'Group code.' }),
    default_store_id: z.int(),
    extension_attributes: StoreDataGroupExtensionInterfaceSchema.exactOptional(),
    id: z.int(),
    name: z.string(),
    root_category_id: z.int(),
    website_id: z.int(),
  })
  .meta({ description: 'Group interface' })

export type StoreDataGroupInterface = z.infer<typeof StoreDataGroupInterfaceSchema>

export const StoreDataStoreConfigExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreConfigInterface',
  })

export type StoreDataStoreConfigExtensionInterface = z.infer<
  typeof StoreDataStoreConfigExtensionInterfaceSchema
>

export const StoreDataStoreConfigInterfaceSchema = z
  .object({
    base_currency_code: z.string().meta({ description: 'Base currency code' }),
    base_link_url: z.string().meta({ description: 'Base link URL for the store' }),
    base_media_url: z.string().meta({ description: 'Base media URL for the store' }),
    base_static_url: z.string().meta({ description: 'Base static URL for the store' }),
    base_url: z.string().meta({ description: 'Base URL for the store' }),
    code: z.string().meta({ description: 'Store code' }),
    default_display_currency_code: z
      .string()
      .meta({ description: 'Default display currency code' }),
    extension_attributes: StoreDataStoreConfigExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'Store id' }),
    locale: z.string().meta({ description: 'Store locale' }),
    secure_base_link_url: z.string().meta({ description: 'Secure base link URL for the store' }),
    secure_base_media_url: z.string().meta({ description: 'Secure base media URL for the store' }),
    secure_base_static_url: z
      .string()
      .meta({ description: 'Secure base static URL for the store' }),
    secure_base_url: z.string().meta({ description: 'Secure base URL for the store' }),
    timezone: z.string().meta({ description: 'Timezone of the store' }),
    website_id: z.int().meta({ description: 'Website id of the store' }),
    weight_unit: z.string().meta({ description: 'The unit of weight' }),
  })
  .meta({ description: 'StoreConfig interface' })

export type StoreDataStoreConfigInterface = z.infer<typeof StoreDataStoreConfigInterfaceSchema>

export const StoreDataStoreExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreInterface',
  })

export type StoreDataStoreExtensionInterface = z.infer<
  typeof StoreDataStoreExtensionInterfaceSchema
>

export const StoreDataStoreInterfaceSchema = z
  .object({
    code: z.string(),
    extension_attributes: StoreDataStoreExtensionInterfaceSchema.exactOptional(),
    id: z.int(),
    name: z.string().meta({ description: 'Store name' }),
    store_group_id: z.int(),
    website_id: z.int(),
  })
  .meta({ description: 'Store interface' })

export type StoreDataStoreInterface = z.infer<typeof StoreDataStoreInterfaceSchema>

export const StoreDataWebsiteExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\WebsiteInterface',
  })

export type StoreDataWebsiteExtensionInterface = z.infer<
  typeof StoreDataWebsiteExtensionInterfaceSchema
>

export const StoreDataWebsiteInterfaceSchema = z
  .object({
    code: z.string(),
    default_group_id: z.int(),
    extension_attributes: StoreDataWebsiteExtensionInterfaceSchema.exactOptional(),
    id: z.int(),
    name: z.string().meta({ description: 'Website name' }),
  })
  .meta({ description: 'Website interface' })

export type StoreDataWebsiteInterface = z.infer<typeof StoreDataWebsiteInterfaceSchema>

export const TaxDataTaxClassExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxClassInterface',
  })

export type TaxDataTaxClassExtensionInterface = z.infer<
  typeof TaxDataTaxClassExtensionInterfaceSchema
>

export const TaxDataTaxClassInterfaceSchema = z
  .object({
    class_id: z.int().meta({ description: 'Tax class ID.' }).exactOptional(),
    class_name: z.string().meta({ description: 'Tax class name.' }),
    class_type: z.string().meta({ description: 'Tax class type.' }),
    extension_attributes: TaxDataTaxClassExtensionInterfaceSchema.exactOptional(),
  })
  .meta({ description: 'Tax class interface.' })

export type TaxDataTaxClassInterface = z.infer<typeof TaxDataTaxClassInterfaceSchema>

export const TaxDataTaxClassSearchResultsInterfaceSchema = z
  .object({
    items: z.array(TaxDataTaxClassInterfaceSchema).meta({ description: 'Items' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface for tax class search results.' })

export type TaxDataTaxClassSearchResultsInterface = z.infer<
  typeof TaxDataTaxClassSearchResultsInterfaceSchema
>

export const TaxDataTaxRateExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateInterface',
  })

export type TaxDataTaxRateExtensionInterface = z.infer<
  typeof TaxDataTaxRateExtensionInterfaceSchema
>

export const TaxDataTaxRateTitleExtensionInterfaceSchema = z
  .object({})
  .meta({
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateTitleInterface',
  })

export type TaxDataTaxRateTitleExtensionInterface = z.infer<
  typeof TaxDataTaxRateTitleExtensionInterfaceSchema
>

export const TaxDataTaxRateTitleInterfaceSchema = z
  .object({
    extension_attributes: TaxDataTaxRateTitleExtensionInterfaceSchema.exactOptional(),
    store_id: z.string().meta({ description: 'Store id' }),
    value: z.string().meta({ description: 'Title value' }),
  })
  .meta({ description: 'Tax rate title interface.' })

export type TaxDataTaxRateTitleInterface = z.infer<typeof TaxDataTaxRateTitleInterfaceSchema>

export const TaxDataTaxRateInterfaceSchema = z
  .object({
    code: z.string().meta({ description: 'Tax rate code' }),
    extension_attributes: TaxDataTaxRateExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'Id' }).exactOptional(),
    rate: z.number().meta({ description: 'Tax rate in percentage' }),
    region_name: z.string().meta({ description: 'Region name' }).exactOptional(),
    tax_country_id: z.string().meta({ description: 'Country id' }),
    tax_postcode: z.string().meta({ description: 'Postcode' }).exactOptional(),
    tax_region_id: z.int().meta({ description: 'Region id' }).exactOptional(),
    titles: z
      .array(TaxDataTaxRateTitleInterfaceSchema)
      .meta({ description: 'Tax rate titles' })
      .exactOptional(),
    zip_from: z.int().meta({ description: 'Zip range from' }).exactOptional(),
    zip_is_range: z.int().meta({ description: 'Zip is range' }).exactOptional(),
    zip_to: z.int().meta({ description: 'Zip range to' }).exactOptional(),
  })
  .meta({ description: 'Tax rate interface.' })

export type TaxDataTaxRateInterface = z.infer<typeof TaxDataTaxRateInterfaceSchema>

export const TaxDataTaxRateSearchResultsInterfaceSchema = z
  .object({
    items: z.array(TaxDataTaxRateInterfaceSchema).meta({ description: 'Items' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface for tax rate search results.' })

export type TaxDataTaxRateSearchResultsInterface = z.infer<
  typeof TaxDataTaxRateSearchResultsInterfaceSchema
>

export const TaxDataTaxRuleExtensionInterfaceSchema = z
  .object({})
  .meta({
    description: 'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRuleInterface',
  })

export type TaxDataTaxRuleExtensionInterface = z.infer<
  typeof TaxDataTaxRuleExtensionInterfaceSchema
>

export const TaxDataTaxRuleInterfaceSchema = z
  .object({
    calculate_subtotal: z.boolean().meta({ description: 'Calculate subtotal.' }).exactOptional(),
    code: z.string().meta({ description: 'Tax rule code' }),
    customer_tax_class_ids: z.array(z.int()).meta({ description: 'Customer tax class id' }),
    extension_attributes: TaxDataTaxRuleExtensionInterfaceSchema.exactOptional(),
    id: z.int().meta({ description: 'Id' }).exactOptional(),
    position: z.int().meta({ description: 'Sort order.' }),
    priority: z.int().meta({ description: 'Priority' }),
    product_tax_class_ids: z.array(z.int()).meta({ description: 'Product tax class id' }),
    tax_rate_ids: z.array(z.int()).meta({ description: 'Tax rate ids' }),
  })
  .meta({ description: 'Tax rule interface.' })

export type TaxDataTaxRuleInterface = z.infer<typeof TaxDataTaxRuleInterfaceSchema>

export const TaxDataTaxRuleSearchResultsInterfaceSchema = z
  .object({
    items: z.array(TaxDataTaxRuleInterfaceSchema).meta({ description: 'Items' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: z.int().meta({ description: 'Total count.' }),
  })
  .meta({ description: 'Interface for tax rule search results.' })

export type TaxDataTaxRuleSearchResultsInterface = z.infer<
  typeof TaxDataTaxRuleSearchResultsInterfaceSchema
>

export const TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema = z
  .object({
    city: z.string(),
    collection_point_id: z.string(),
    country: z.string(),
    entity_id: z.int(),
    name: z.string(),
    opening_hours: z.array(z.string()),
    postcode: z.string(),
    recipient_address_id: z.int(),
    region: z.string(),
    selected: z.boolean(),
    shipping_experiences: z.array(z.string()),
    street: z.array(z.string()),
  })
  .meta({ description: 'Temando Quote Collection Point Interface – Checkout/Quoting' })

export type TemandoShippingDataCollectionPointQuoteCollectionPointInterface = z.infer<
  typeof TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema
>

export const TemandoShippingDataCollectionPointSearchRequestInterfaceSchema = z
  .object({
    country_id: z.string(),
    pending: z.boolean(),
    postcode: z.string(),
    shipping_address_id: z.int(),
  })
  .meta({ description: 'Temando Collection Point Search Request Interface' })

export type TemandoShippingDataCollectionPointSearchRequestInterface = z.infer<
  typeof TemandoShippingDataCollectionPointSearchRequestInterfaceSchema
>

export const AmazonPaymentAddressManagementV1GetBillingAddressPutAmazonpaymentaddressmanagementv1getbillingaddressputbodyRequestBody =
  {
    content: {
      'application/json': { schema: z.object({ addressConsentToken: z.string() }) },
      'application/xml': { schema: z.object({ addressConsentToken: z.string() }) },
    },
  }
export const BundleProductLinkManagementV1SaveChildPutBundleproductlinkmanagementv1savechildputbodyRequestBody =
  {
    content: {
      'application/json': { schema: z.object({ linkedProduct: BundleDataLinkInterfaceSchema }) },
      'application/xml': { schema: z.object({ linkedProduct: BundleDataLinkInterfaceSchema }) },
    },
  }
export const BundleProductOptionManagementV1SavePostBundleproductoptionmanagementv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: z.object({ option: BundleDataOptionInterfaceSchema }) },
      'application/xml': { schema: z.object({ option: BundleDataOptionInterfaceSchema }) },
    },
  }
export const CatalogBasePriceStorageV1GetPostCatalogbasepricestoragev1getpostbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ skus: z.array(z.string()) }) },
    'application/xml': { schema: z.object({ skus: z.array(z.string()) }) },
  },
}
export const CatalogCategoryLinkRepositoryV1SavePostCatalogcategorylinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
      },
      'application/xml': {
        schema: z.object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
      },
    },
  }
export const CatalogCategoryRepositoryV1SavePostCatalogcategoryrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: z.object({ category: CatalogDataCategoryInterfaceSchema }) },
      'application/xml': { schema: z.object({ category: CatalogDataCategoryInterfaceSchema }) },
    },
  }
export const CatalogProductAttributeGroupRepositoryV1SavePostCatalogproductattributegrouprepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: z.object({ group: EavDataAttributeGroupInterfaceSchema }) },
      'application/xml': { schema: z.object({ group: EavDataAttributeGroupInterfaceSchema }) },
    },
  }
export const CatalogProductAttributeMediaGalleryManagementV1CreatePostCatalogproductattributemediagallerymanagementv1createpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
      },
      'application/xml': {
        schema: z.object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
      },
    },
  }
export const CatalogProductAttributeRepositoryV1SavePostCatalogproductattributerepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ attribute: CatalogDataProductAttributeInterfaceSchema }),
      },
      'application/xml': {
        schema: z.object({ attribute: CatalogDataProductAttributeInterfaceSchema }),
      },
    },
  }
export const CatalogProductCustomOptionRepositoryV1SavePostCatalogproductcustomoptionrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ option: CatalogDataProductCustomOptionInterfaceSchema }),
      },
      'application/xml': {
        schema: z.object({ option: CatalogDataProductCustomOptionInterfaceSchema }),
      },
    },
  }
export const CatalogProductRepositoryV1SavePostCatalogproductrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        product: CatalogDataProductInterfaceSchema,
        saveOptions: z.boolean().exactOptional(),
      }),
    },
    'application/xml': {
      schema: z.object({
        product: CatalogDataProductInterfaceSchema,
        saveOptions: z.boolean().exactOptional(),
      }),
    },
  },
}
export const CatalogProductWebsiteLinkRepositoryV1SavePostCatalogproductwebsitelinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
      },
      'application/xml': {
        schema: z.object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
      },
    },
  }
export const CatalogSpecialPriceStorageV1UpdatePostCatalogspecialpricestoragev1updatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ prices: z.array(CatalogDataSpecialPriceInterfaceSchema) }),
      },
      'application/xml': {
        schema: z.object({ prices: z.array(CatalogDataSpecialPriceInterfaceSchema) }),
      },
    },
  }
export const CatalogTierPriceStorageV1UpdatePostCatalogtierpricestoragev1updatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ prices: z.array(CatalogDataTierPriceInterfaceSchema) }),
      },
      'application/xml': {
        schema: z.object({ prices: z.array(CatalogDataTierPriceInterfaceSchema) }),
      },
    },
  }
export const CheckoutGuestPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutguestpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({
          billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
          email: z.string(),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      },
      'application/xml': {
        schema: z.object({
          billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
          email: z.string(),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      },
    },
  }
export const CheckoutPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({
          billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      },
      'application/xml': {
        schema: z.object({
          billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      },
    },
  }
export const CheckoutShippingInformationManagementV1SaveAddressInformationPostCheckoutshippinginformationmanagementv1saveaddressinformationpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
      },
      'application/xml': {
        schema: z.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
      },
    },
  }
export const CheckoutTotalsInformationManagementV1CalculatePostCheckouttotalsinformationmanagementv1calculatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
      },
      'application/xml': {
        schema: z.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
      },
    },
  }
export const CmsBlockRepositoryV1SavePostCmsblockrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ block: CmsDataBlockInterfaceSchema }) },
    'application/xml': { schema: z.object({ block: CmsDataBlockInterfaceSchema }) },
  },
}
export const CmsPageRepositoryV1SavePostCmspagerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ page: CmsDataPageInterfaceSchema }) },
    'application/xml': { schema: z.object({ page: CmsDataPageInterfaceSchema }) },
  },
}
export const CompanyCompanyRepositoryV1SavePostCompanycompanyrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ company: CompanyDataCompanyInterfaceSchema }) },
    'application/xml': { schema: z.object({ company: CompanyDataCompanyInterfaceSchema }) },
  },
}
export const CompanyCreditCreditBalanceManagementV1DecreasePostCompanycreditcreditbalancemanagementv1decreasepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({
          comment: z.string().meta({ description: '[optional]' }).exactOptional(),
          currency: z.string(),
          operationType: z.int(),
          options: CompanyCreditDataCreditBalanceOptionsInterfaceSchema.exactOptional(),
          value: z.number(),
        }),
      },
      'application/xml': {
        schema: z.object({
          comment: z.string().meta({ description: '[optional]' }).exactOptional(),
          currency: z.string(),
          operationType: z.int(),
          options: CompanyCreditDataCreditBalanceOptionsInterfaceSchema.exactOptional(),
          value: z.number(),
        }),
      },
    },
  }
export const CompanyRoleRepositoryV1SavePostCompanyrolerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ role: CompanyDataRoleInterfaceSchema }) },
    'application/xml': { schema: z.object({ role: CompanyDataRoleInterfaceSchema }) },
  },
}
export const CompanyTeamRepositoryV1CreatePostCompanyteamrepositoryv1createpostbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ team: CompanyDataTeamInterfaceSchema }) },
    'application/xml': { schema: z.object({ team: CompanyDataTeamInterfaceSchema }) },
  },
}
export const ConfigurableProductOptionRepositoryV1SavePostConfigurableproductoptionrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ option: ConfigurableProductDataOptionInterfaceSchema }),
      },
      'application/xml': {
        schema: z.object({ option: ConfigurableProductDataOptionInterfaceSchema }),
      },
    },
  }
export const CustomerAccountManagementV1ActivateByIdPutCustomeraccountmanagementv1activatebyidputbodyRequestBody =
  {
    content: {
      'application/json': { schema: z.object({ confirmationKey: z.string() }) },
      'application/xml': { schema: z.object({ confirmationKey: z.string() }) },
    },
  }
export const CustomerCustomerRepositoryV1SavePutCustomercustomerrepositoryv1saveputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({
          customer: CustomerDataCustomerInterfaceSchema,
          passwordHash: z.string().exactOptional(),
        }),
      },
      'application/xml': {
        schema: z.object({
          customer: CustomerDataCustomerInterfaceSchema,
          passwordHash: z.string().exactOptional(),
        }),
      },
    },
  }
export const CustomerGroupRepositoryV1SavePostCustomergrouprepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ group: CustomerDataGroupInterfaceSchema }) },
    'application/xml': { schema: z.object({ group: CustomerDataGroupInterfaceSchema }) },
  },
}
export const DownloadableLinkRepositoryV1SavePostDownloadablelinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({
          isGlobalScopeContent: z.boolean().exactOptional(),
          link: DownloadableDataLinkInterfaceSchema,
        }),
      },
      'application/xml': {
        schema: z.object({
          isGlobalScopeContent: z.boolean().exactOptional(),
          link: DownloadableDataLinkInterfaceSchema,
        }),
      },
    },
  }
export const DownloadableSampleRepositoryV1SavePostDownloadablesamplerepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({
          isGlobalScopeContent: z.boolean().exactOptional(),
          sample: DownloadableDataSampleInterfaceSchema,
        }),
      },
      'application/xml': {
        schema: z.object({
          isGlobalScopeContent: z.boolean().exactOptional(),
          sample: DownloadableDataSampleInterfaceSchema,
        }),
      },
    },
  }
export const EavAttributeSetRepositoryV1SavePutEavattributesetrepositoryv1saveputbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ attributeSet: EavDataAttributeSetInterfaceSchema }) },
    'application/xml': { schema: z.object({ attributeSet: EavDataAttributeSetInterfaceSchema }) },
  },
}
export const GiftCardAccountGuestGiftCardAccountManagementV1AddGiftCardPostGiftcardaccountguestgiftcardaccountmanagementv1addgiftcardpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({
          giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
        }),
      },
      'application/xml': {
        schema: z.object({
          giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
        }),
      },
    },
  }
export const GiftMessageCartRepositoryV1SavePostGiftmessagecartrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
      },
      'application/xml': {
        schema: z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
      },
    },
  }
export const GiftRegistryShippingMethodManagementV1EstimateByRegistryIdPostGiftregistryshippingmethodmanagementv1estimatebyregistryidpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ registryId: z.int().meta({ description: 'The estimate registry id' }) }),
      },
      'application/xml': {
        schema: z.object({ registryId: z.int().meta({ description: 'The estimate registry id' }) }),
      },
    },
  }
export const GiftWrappingWrappingRepositoryV1SavePostGiftwrappingwrappingrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({
          data: GiftWrappingDataWrappingInterfaceSchema,
          storeId: z.int().exactOptional(),
        }),
      },
      'application/xml': {
        schema: z.object({
          data: GiftWrappingDataWrappingInterfaceSchema,
          storeId: z.int().exactOptional(),
        }),
      },
    },
  }
export const IntegrationAdminTokenServiceV1CreateAdminAccessTokenPostIntegrationadmintokenservicev1createadminaccesstokenpostbodyRequestBody =
  {
    content: {
      'application/json': { schema: z.object({ password: z.string(), username: z.string() }) },
      'application/xml': { schema: z.object({ password: z.string(), username: z.string() }) },
    },
  }
export const QuoteBillingAddressManagementV1AssignPostQuotebillingaddressmanagementv1assignpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({
          address: QuoteDataAddressInterfaceSchema,
          useForShipping: z.boolean().exactOptional(),
        }),
      },
      'application/xml': {
        schema: z.object({
          address: QuoteDataAddressInterfaceSchema,
          useForShipping: z.boolean().exactOptional(),
        }),
      },
    },
  }
export const QuoteCartItemRepositoryV1SavePostQuotecartitemrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ cartItem: QuoteDataCartItemInterfaceSchema }) },
    'application/xml': { schema: z.object({ cartItem: QuoteDataCartItemInterfaceSchema }) },
  },
}
export const QuoteCartManagementV1AssignCustomerPutQuotecartmanagementv1assigncustomerputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({
          customerId: z.int().meta({ description: 'The customer ID.' }),
          storeId: z.int(),
        }),
      },
      'application/xml': {
        schema: z.object({
          customerId: z.int().meta({ description: 'The customer ID.' }),
          storeId: z.int(),
        }),
      },
    },
  }
export const QuoteCartManagementV1PlaceOrderPutQuotecartmanagementv1placeorderputbodyRequestBody = {
  content: {
    'application/json': {
      schema: z.object({ paymentMethod: QuoteDataPaymentInterfaceSchema.exactOptional() }),
    },
    'application/xml': {
      schema: z.object({ paymentMethod: QuoteDataPaymentInterfaceSchema.exactOptional() }),
    },
  },
}
export const QuoteCartRepositoryV1SavePutQuotecartrepositoryv1saveputbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ quote: QuoteDataCartInterfaceSchema }) },
    'application/xml': { schema: z.object({ quote: QuoteDataCartInterfaceSchema }) },
  },
}
export const QuoteCartTotalManagementV1CollectTotalsPutQuotecarttotalmanagementv1collecttotalsputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({
          additionalData: QuoteDataTotalsAdditionalDataInterfaceSchema.exactOptional(),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
          shippingCarrierCode: z
            .string()
            .meta({ description: 'The carrier code.' })
            .exactOptional(),
          shippingMethodCode: z
            .string()
            .meta({ description: 'The shipping method code.' })
            .exactOptional(),
        }),
      },
      'application/xml': {
        schema: z.object({
          additionalData: QuoteDataTotalsAdditionalDataInterfaceSchema.exactOptional(),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
          shippingCarrierCode: z
            .string()
            .meta({ description: 'The carrier code.' })
            .exactOptional(),
          shippingMethodCode: z
            .string()
            .meta({ description: 'The shipping method code.' })
            .exactOptional(),
        }),
      },
    },
  }
export const QuotePaymentMethodManagementV1SetPutQuotepaymentmethodmanagementv1setputbodyRequestBody =
  {
    content: {
      'application/json': { schema: z.object({ method: QuoteDataPaymentInterfaceSchema }) },
      'application/xml': { schema: z.object({ method: QuoteDataPaymentInterfaceSchema }) },
    },
  }
export const QuoteShipmentEstimationV1EstimateByExtendedAddressPostQuoteshipmentestimationv1estimatebyextendedaddresspostbodyRequestBody =
  {
    content: {
      'application/json': { schema: z.object({ address: QuoteDataAddressInterfaceSchema }) },
      'application/xml': { schema: z.object({ address: QuoteDataAddressInterfaceSchema }) },
    },
  }
export const QuoteShippingMethodManagementV1EstimateByAddressIdPostQuoteshippingmethodmanagementv1estimatebyaddressidpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ addressId: z.int().meta({ description: 'The estimate address id' }) }),
      },
      'application/xml': {
        schema: z.object({ addressId: z.int().meta({ description: 'The estimate address id' }) }),
      },
    },
  }
export const RmaRmaManagementV1SaveRmaPostRmarmamanagementv1savermapostbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ rmaDataObject: RmaDataRmaInterfaceSchema }) },
    'application/xml': { schema: z.object({ rmaDataObject: RmaDataRmaInterfaceSchema }) },
  },
}
export const SalesOrderRepositoryV1SavePostSalesorderrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ entity: SalesDataOrderInterfaceSchema }) },
    'application/xml': { schema: z.object({ entity: SalesDataOrderInterfaceSchema }) },
  },
}
export const SalesRuleCouponRepositoryV1SavePostSalesrulecouponrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: z.object({ coupon: SalesRuleDataCouponInterfaceSchema }) },
      'application/xml': { schema: z.object({ coupon: SalesRuleDataCouponInterfaceSchema }) },
    },
  }
export const SalesRuleRuleRepositoryV1SavePostSalesrulerulerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ rule: SalesRuleDataRuleInterfaceSchema }) },
    'application/xml': { schema: z.object({ rule: SalesRuleDataRuleInterfaceSchema }) },
  },
}
export const SharedCatalogCategoryManagementV1AssignCategoriesPostSharedcatalogcategorymanagementv1assigncategoriespostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ categories: z.array(CatalogDataCategoryInterfaceSchema) }),
      },
      'application/xml': {
        schema: z.object({ categories: z.array(CatalogDataCategoryInterfaceSchema) }),
      },
    },
  }
export const SharedCatalogCompanyManagementV1AssignCompaniesPostSharedcatalogcompanymanagementv1assigncompaniespostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ companies: z.array(CompanyDataCompanyInterfaceSchema) }),
      },
      'application/xml': {
        schema: z.object({ companies: z.array(CompanyDataCompanyInterfaceSchema) }),
      },
    },
  }
export const SharedCatalogProductManagementV1AssignProductsPostSharedcatalogproductmanagementv1assignproductspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ products: z.array(CatalogDataProductInterfaceSchema) }),
      },
      'application/xml': {
        schema: z.object({ products: z.array(CatalogDataProductInterfaceSchema) }),
      },
    },
  }
export const SharedCatalogSharedCatalogRepositoryV1SavePostSharedcatalogsharedcatalogrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
      },
      'application/xml': {
        schema: z.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
      },
    },
  }
export const TaxTaxClassRepositoryV1SavePostTaxtaxclassrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ taxClass: TaxDataTaxClassInterfaceSchema }) },
    'application/xml': { schema: z.object({ taxClass: TaxDataTaxClassInterfaceSchema }) },
  },
}
export const TaxTaxRateRepositoryV1SavePostTaxtaxraterepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ taxRate: TaxDataTaxRateInterfaceSchema }) },
    'application/xml': { schema: z.object({ taxRate: TaxDataTaxRateInterfaceSchema }) },
  },
}
export const TaxTaxRuleRepositoryV1SavePostTaxtaxrulerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: z.object({ rule: TaxDataTaxRuleInterfaceSchema }) },
    'application/xml': { schema: z.object({ rule: TaxDataTaxRuleInterfaceSchema }) },
  },
}
export const TemandoShippingCollectionPointCartCollectionPointManagementV1SaveSearchRequestPutTemandoshippingcollectionpointcartcollectionpointmanagementv1savesearchrequestputbodyRequestBody =
  {
    content: {
      'application/json': { schema: z.object({ countryId: z.string(), postcode: z.string() }) },
      'application/xml': { schema: z.object({ countryId: z.string(), postcode: z.string() }) },
    },
  }
export const TemandoShippingCollectionPointCartCollectionPointManagementV1SelectCollectionPointPostTemandoshippingcollectionpointcartcollectionpointmanagementv1selectcollectionpointpostbodyRequestBody =
  {
    content: {
      'application/json': { schema: z.object({ entityId: z.int() }) },
      'application/xml': { schema: z.object({ entityId: z.int() }) },
    },
  }
export const TemandoShippingQuoteCartCheckoutFieldManagementV1SaveCheckoutFieldsPostTemandoshippingquotecartcheckoutfieldmanagementv1savecheckoutfieldspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: z.object({ serviceSelection: z.array(FrameworkAttributeInterfaceSchema) }),
      },
      'application/xml': {
        schema: z.object({ serviceSelection: z.array(FrameworkAttributeInterfaceSchema) }),
      },
    },
  }
export const TemandoShippingQuoteCartDeliveryOptionManagementV1SavePostTemandoshippingquotecartdeliveryoptionmanagementv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: z.object({ selectedOption: z.string() }) },
      'application/xml': { schema: z.object({ selectedOption: z.string() }) },
    },
  }

export const deleteV1AddressesAddressIdHandler = defineHandler({
  param: z.object({
    addressId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const putV1AmazonBillingAddressAmazonOrderReferenceIdHandler = defineHandler({
  param: z.object({ amazonOrderReferenceId: z.string() }),
  json: z.object({ addressConsentToken: z.string() }),
  response: z.string(),
})

export const putV1AmazonShippingAddressAmazonOrderReferenceIdHandler = defineHandler({
  param: z.object({ amazonOrderReferenceId: z.string() }),
  json: z.object({ addressConsentToken: z.string() }),
  response: z.string(),
})

export const deleteV1AmazonOrderRefHandler = defineHandler({})

export const getV1AnalyticsLinkHandler = defineHandler({
  response: AnalyticsDataLinkInterfaceSchema,
})

export const getV1AttributeMetadataCustomerHandler = defineHandler({
  response: z.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1AttributeMetadataCustomerAttributeAttributeCodeHandler = defineHandler({
  param: z.object({ attributeCode: z.string() }),
  response: CustomerDataAttributeMetadataInterfaceSchema,
})

export const getV1AttributeMetadataCustomerCustomHandler = defineHandler({
  query: z.object({ dataInterfaceName: z.string().exactOptional() }),
  response: z.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1AttributeMetadataCustomerFormFormCodeHandler = defineHandler({
  param: z.object({ formCode: z.string() }),
  response: z.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1AttributeMetadataCustomerAddressHandler = defineHandler({
  response: z.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1AttributeMetadataCustomerAddressAttributeAttributeCodeHandler = defineHandler({
  param: z.object({ attributeCode: z.string() }),
  response: CustomerDataAttributeMetadataInterfaceSchema,
})

export const getV1AttributeMetadataCustomerAddressCustomHandler = defineHandler({
  query: z.object({ dataInterfaceName: z.string().exactOptional() }),
  response: z.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1AttributeMetadataCustomerAddressFormFormCodeHandler = defineHandler({
  param: z.object({ formCode: z.string() }),
  response: z.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1BulkBulkUuidDetailedStatusHandler = defineHandler({
  param: z.object({ bulkUuid: z.string() }),
  response: AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema,
})

export const getV1BulkBulkUuidOperationStatusStatusHandler = defineHandler({
  param: z.object({
    bulkUuid: z.string(),
    status: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.int(),
})

export const getV1BulkBulkUuidStatusHandler = defineHandler({
  param: z.object({ bulkUuid: z.string() }),
  response: AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema,
})

export const postV1BundleProductsOptionsAddHandler = defineHandler({
  json: z.object({ option: BundleDataOptionInterfaceSchema }),
  response: z.int(),
})

export const getV1BundleProductsOptionsTypesHandler = defineHandler({
  response: z.array(BundleDataOptionTypeInterfaceSchema),
})

export const putV1BundleProductsOptionsOptionIdHandler = defineHandler({
  param: z.object({ optionId: z.string() }),
  json: z.object({ option: BundleDataOptionInterfaceSchema }),
  response: z.int(),
})

export const getV1BundleProductsProductSkuChildrenHandler = defineHandler({
  param: z.object({ productSku: z.string() }),
  query: z.object({
    optionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(BundleDataLinkInterfaceSchema),
})

export const putV1BundleProductsSkuLinksIdHandler = defineHandler({
  param: z.object({ sku: z.string(), id: z.string() }),
  json: z.object({ linkedProduct: BundleDataLinkInterfaceSchema }),
  response: z.boolean(),
})

export const postV1BundleProductsSkuLinksOptionIdHandler = defineHandler({
  param: z.object({
    sku: z.string(),
    optionId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ linkedProduct: BundleDataLinkInterfaceSchema }),
  response: z.int(),
})

export const getV1BundleProductsSkuOptionsAllHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  response: z.array(BundleDataOptionInterfaceSchema),
})

export const getV1BundleProductsSkuOptionsOptionIdHandler = defineHandler({
  param: z.object({
    sku: z.string(),
    optionId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: BundleDataOptionInterfaceSchema,
})

export const deleteV1BundleProductsSkuOptionsOptionIdHandler = defineHandler({
  param: z.object({
    sku: z.string(),
    optionId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const deleteV1BundleProductsSkuOptionsOptionIdChildrenChildSkuHandler = defineHandler({
  param: z.object({
    sku: z.string(),
    optionId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    childSku: z.string(),
  }),
  response: z.boolean(),
})

export const postV1CartsIndexHandler = defineHandler({
  response: z.int().meta({ description: 'Cart ID.' }),
})

export const getV1CartsGuestCartsCartIdCheckGiftCardGiftCardCodeHandler = defineHandler({
  param: z.object({ cartId: z.string(), giftCardCode: z.string() }),
  response: z.number(),
})

export const postV1CartsGuestCartsCartIdGiftCardsHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
  response: z.boolean(),
})

export const deleteV1CartsGuestCartsCartIdGiftCardsGiftCardCodeHandler = defineHandler({
  param: z.object({ cartId: z.string(), giftCardCode: z.string() }),
  response: z.boolean(),
})

export const getV1CartsLicenceHandler = defineHandler({
  response: z.array(CheckoutAgreementsDataAgreementInterfaceSchema),
})

export const getV1CartsMineHandler = defineHandler({ response: QuoteDataCartInterfaceSchema })

export const putV1CartsMineHandler = defineHandler({
  json: z.object({ quote: QuoteDataCartInterfaceSchema }),
})

export const postV1CartsMineHandler = defineHandler({
  response: z
    .int()
    .meta({
      description:
        'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
    }),
})

export const postV1CartsMineBalanceApplyHandler = defineHandler({ response: z.boolean() })

export const postV1CartsMineBalanceUnapplyHandler = defineHandler({ response: z.boolean() })

export const getV1CartsMineBillingAddressHandler = defineHandler({
  response: QuoteDataAddressInterfaceSchema,
})

export const postV1CartsMineBillingAddressHandler = defineHandler({
  json: z.object({
    address: QuoteDataAddressInterfaceSchema,
    useForShipping: z.boolean().exactOptional(),
  }),
  response: z.int().meta({ description: 'Address ID.' }),
})

export const getV1CartsMineCheckGiftCardGiftCardCodeHandler = defineHandler({
  param: z.object({ giftCardCode: z.string() }),
  response: z.number(),
})

export const postV1CartsMineCheckoutFieldsHandler = defineHandler({
  json: z.object({ serviceSelection: z.array(FrameworkAttributeInterfaceSchema) }),
})

export const putV1CartsMineCollectTotalsHandler = defineHandler({
  json: z.object({
    additionalData: QuoteDataTotalsAdditionalDataInterfaceSchema.exactOptional(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
    shippingCarrierCode: z.string().meta({ description: 'The carrier code.' }).exactOptional(),
    shippingMethodCode: z
      .string()
      .meta({ description: 'The shipping method code.' })
      .exactOptional(),
  }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const putV1CartsMineCollectionPointSearchRequestHandler = defineHandler({
  json: z.object({ countryId: z.string(), postcode: z.string() }),
  response: TemandoShippingDataCollectionPointSearchRequestInterfaceSchema,
})

export const deleteV1CartsMineCollectionPointSearchRequestHandler = defineHandler({
  response: z.boolean(),
})

export const getV1CartsMineCollectionPointSearchResultHandler = defineHandler({
  response: z.array(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema),
})

export const postV1CartsMineCollectionPointSelectHandler = defineHandler({
  json: z.object({ entityId: z.int() }),
  response: z.boolean(),
})

export const getV1CartsMineCouponsHandler = defineHandler({
  response: z.string().meta({ description: 'The coupon code data.' }),
})

export const deleteV1CartsMineCouponsHandler = defineHandler({ response: z.boolean() })

export const putV1CartsMineCouponsCouponCodeHandler = defineHandler({
  param: z.object({ couponCode: z.string() }),
  response: z.boolean(),
})

export const postV1CartsMineDeliveryOptionHandler = defineHandler({
  json: z.object({ selectedOption: z.string() }),
})

export const postV1CartsMineEstimateShippingMethodsHandler = defineHandler({
  json: z.object({ address: QuoteDataAddressInterfaceSchema }),
  response: z
    .array(QuoteDataShippingMethodInterfaceSchema)
    .meta({ description: 'An array of shipping methods' }),
})

export const postV1CartsMineEstimateShippingMethodsByAddressIdHandler = defineHandler({
  json: z.object({ addressId: z.int().meta({ description: 'The estimate address id' }) }),
  response: z
    .array(QuoteDataShippingMethodInterfaceSchema)
    .meta({ description: 'An array of shipping methods.' }),
})

export const getV1CartsMineGiftMessageHandler = defineHandler({
  response: GiftMessageDataMessageInterfaceSchema,
})

export const postV1CartsMineGiftMessageHandler = defineHandler({
  json: z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
  response: z.boolean(),
})

export const getV1CartsMineGiftMessageItemIdHandler = defineHandler({
  param: z.object({
    itemId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: GiftMessageDataMessageInterfaceSchema,
})

export const postV1CartsMineGiftMessageItemIdHandler = defineHandler({
  param: z.object({
    itemId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
  response: z.boolean(),
})

export const postV1CartsMineGiftCardsHandler = defineHandler({
  json: z.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
  response: z.boolean(),
})

export const deleteV1CartsMineGiftCardsGiftCardCodeHandler = defineHandler({
  param: z.object({ giftCardCode: z.string() }),
  response: z.boolean(),
})

export const getV1CartsMineItemsHandler = defineHandler({
  response: z.array(QuoteDataCartItemInterfaceSchema).meta({ description: 'Array of items.' }),
})

export const postV1CartsMineItemsHandler = defineHandler({
  json: z.object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  response: QuoteDataCartItemInterfaceSchema,
})

export const putV1CartsMineItemsItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string() }),
  json: z.object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  response: QuoteDataCartItemInterfaceSchema,
})

export const deleteV1CartsMineItemsItemIdHandler = defineHandler({
  param: z.object({
    itemId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const putV1CartsMineOrderHandler = defineHandler({
  json: z.object({ paymentMethod: QuoteDataPaymentInterfaceSchema.exactOptional() }),
  response: z.int().meta({ description: 'Order ID.' }),
})

export const getV1CartsMinePaymentInformationHandler = defineHandler({
  response: CheckoutDataPaymentDetailsInterfaceSchema,
})

export const postV1CartsMinePaymentInformationHandler = defineHandler({
  json: z.object({
    billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  response: z.int().meta({ description: 'Order ID.' }),
})

export const getV1CartsMinePaymentMethodsHandler = defineHandler({
  response: z
    .array(QuoteDataPaymentMethodInterfaceSchema)
    .meta({ description: 'Array of payment methods.' }),
})

export const getV1CartsMineSelectedPaymentMethodHandler = defineHandler({
  response: QuoteDataPaymentInterfaceSchema,
})

export const putV1CartsMineSelectedPaymentMethodHandler = defineHandler({
  json: z.object({ method: QuoteDataPaymentInterfaceSchema }),
  response: z.string().meta({ description: 'redirect url or error message.' }),
})

export const postV1CartsMineSetPaymentInformationHandler = defineHandler({
  json: z.object({
    billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  response: z.int().meta({ description: 'Order ID.' }),
})

export const postV1CartsMineShippingInformationHandler = defineHandler({
  json: z.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
  response: CheckoutDataPaymentDetailsInterfaceSchema,
})

export const getV1CartsMineShippingMethodsHandler = defineHandler({
  response: z
    .array(QuoteDataShippingMethodInterfaceSchema)
    .meta({ description: 'An array of shipping methods.' }),
})

export const getV1CartsMineTotalsHandler = defineHandler({
  response: QuoteDataTotalsInterfaceSchema,
})

export const postV1CartsMineTotalsInformationHandler = defineHandler({
  json: z.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const getV1CartsSearchHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: QuoteDataCartSearchResultsInterfaceSchema,
})

export const getV1CartsCartIdHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: QuoteDataCartInterfaceSchema,
})

export const putV1CartsCartIdHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    customerId: z.int().meta({ description: 'The customer ID.' }),
    storeId: z.int(),
  }),
  response: z.boolean(),
})

export const getV1CartsCartIdBillingAddressHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: QuoteDataAddressInterfaceSchema,
})

export const postV1CartsCartIdBillingAddressHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    address: QuoteDataAddressInterfaceSchema,
    useForShipping: z.boolean().exactOptional(),
  }),
  response: z.int().meta({ description: 'Address ID.' }),
})

export const getV1CartsCartIdCouponsHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.string().meta({ description: 'The coupon code data.' }),
})

export const deleteV1CartsCartIdCouponsHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const putV1CartsCartIdCouponsCouponCodeHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    couponCode: z.string(),
  }),
  response: z.boolean(),
})

export const postV1CartsCartIdEstimateShippingMethodsHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ address: QuoteDataAddressInterfaceSchema }),
  response: z
    .array(QuoteDataShippingMethodInterfaceSchema)
    .meta({ description: 'An array of shipping methods' }),
})

export const postV1CartsCartIdEstimateShippingMethodsByAddressIdHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ addressId: z.int().meta({ description: 'The estimate address id' }) }),
  response: z
    .array(QuoteDataShippingMethodInterfaceSchema)
    .meta({ description: 'An array of shipping methods.' }),
})

export const getV1CartsCartIdGiftMessageHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: GiftMessageDataMessageInterfaceSchema,
})

export const postV1CartsCartIdGiftMessageHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
  response: z.boolean(),
})

export const getV1CartsCartIdGiftMessageItemIdHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    itemId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: GiftMessageDataMessageInterfaceSchema,
})

export const postV1CartsCartIdGiftMessageItemIdHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    itemId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
  response: z.boolean(),
})

export const putV1CartsCartIdGiftCardsHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
  response: z.boolean(),
})

export const deleteV1CartsCartIdGiftCardsGiftCardCodeHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    giftCardCode: z.string(),
  }),
  response: z.boolean(),
})

export const getV1CartsCartIdItemsHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(QuoteDataCartItemInterfaceSchema).meta({ description: 'Array of items.' }),
})

export const putV1CartsCartIdItemsItemIdHandler = defineHandler({
  param: z.object({ cartId: z.string(), itemId: z.string() }),
  json: z.object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  response: QuoteDataCartItemInterfaceSchema,
})

export const deleteV1CartsCartIdItemsItemIdHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    itemId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const putV1CartsCartIdOrderHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ paymentMethod: QuoteDataPaymentInterfaceSchema.exactOptional() }),
  response: z.int().meta({ description: 'Order ID.' }),
})

export const getV1CartsCartIdPaymentMethodsHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z
    .array(QuoteDataPaymentMethodInterfaceSchema)
    .meta({ description: 'Array of payment methods.' }),
})

export const getV1CartsCartIdSelectedPaymentMethodHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: QuoteDataPaymentInterfaceSchema,
})

export const putV1CartsCartIdSelectedPaymentMethodHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ method: QuoteDataPaymentInterfaceSchema }),
  response: z.string().meta({ description: 'redirect url or error message.' }),
})

export const postV1CartsCartIdShippingInformationHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
  response: CheckoutDataPaymentDetailsInterfaceSchema,
})

export const getV1CartsCartIdShippingMethodsHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z
    .array(QuoteDataShippingMethodInterfaceSchema)
    .meta({ description: 'An array of shipping methods.' }),
})

export const getV1CartsCartIdTotalsHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const postV1CartsCartIdTotalsInformationHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const getV1CartsQuoteIdGiftCardsHandler = defineHandler({
  param: z.object({
    quoteId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: GiftCardAccountDataGiftCardAccountInterfaceSchema,
})

export const postV1CartsQuoteIdItemsHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: z.object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  response: QuoteDataCartItemInterfaceSchema,
})

export const getV1CategoriesHandler = defineHandler({
  query: z.object({
    rootCategoryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    depth: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CatalogDataCategoryTreeInterfaceSchema,
})

export const postV1CategoriesHandler = defineHandler({
  json: z.object({ category: CatalogDataCategoryInterfaceSchema }),
  response: CatalogDataCategoryInterfaceSchema,
})

export const getV1CategoriesAttributesHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CatalogDataCategoryAttributeSearchResultsInterfaceSchema,
})

export const getV1CategoriesAttributesAttributeCodeHandler = defineHandler({
  param: z.object({ attributeCode: z.string() }),
  response: CatalogDataCategoryAttributeInterfaceSchema,
})

export const getV1CategoriesAttributesAttributeCodeOptionsHandler = defineHandler({
  param: z.object({ attributeCode: z.string() }),
  response: z.array(EavDataAttributeOptionInterfaceSchema),
})

export const getV1CategoriesListHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CatalogDataCategorySearchResultsInterfaceSchema,
})

export const getV1CategoriesCategoryIdHandler = defineHandler({
  param: z.object({
    categoryId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    storeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CatalogDataCategoryInterfaceSchema,
})

export const deleteV1CategoriesCategoryIdHandler = defineHandler({
  param: z.object({
    categoryId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean().meta({ description: 'Will returned True if deleted' }),
})

export const putV1CategoriesCategoryIdMoveHandler = defineHandler({
  param: z.object({
    categoryId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ afterId: z.int().exactOptional(), parentId: z.int() }),
  response: z.boolean(),
})

export const getV1CategoriesCategoryIdProductsHandler = defineHandler({
  param: z.object({
    categoryId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(CatalogDataCategoryProductLinkInterfaceSchema),
})

export const putV1CategoriesCategoryIdProductsHandler = defineHandler({
  param: z.object({ categoryId: z.string() }),
  json: z.object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
  response: z.boolean().meta({ description: 'will returned True if assigned' }),
})

export const postV1CategoriesCategoryIdProductsHandler = defineHandler({
  param: z.object({ categoryId: z.string() }),
  json: z.object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
  response: z.boolean().meta({ description: 'will returned True if assigned' }),
})

export const deleteV1CategoriesCategoryIdProductsSkuHandler = defineHandler({
  param: z.object({ categoryId: z.string(), sku: z.string() }),
  response: z
    .boolean()
    .meta({ description: 'will returned True if products successfully deleted' }),
})

export const putV1CategoriesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ category: CatalogDataCategoryInterfaceSchema }),
  response: CatalogDataCategoryInterfaceSchema,
})

export const postV1CmsBlockHandler = defineHandler({
  json: z.object({ block: CmsDataBlockInterfaceSchema }),
  response: CmsDataBlockInterfaceSchema,
})

export const getV1CmsBlockSearchHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CmsDataBlockSearchResultsInterfaceSchema,
})

export const getV1CmsBlockBlockIdHandler = defineHandler({
  param: z.object({
    blockId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CmsDataBlockInterfaceSchema,
})

export const deleteV1CmsBlockBlockIdHandler = defineHandler({
  param: z.object({
    blockId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const putV1CmsBlockIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ block: CmsDataBlockInterfaceSchema }),
  response: CmsDataBlockInterfaceSchema,
})

export const postV1CmsPageHandler = defineHandler({
  json: z.object({ page: CmsDataPageInterfaceSchema }),
  response: CmsDataPageInterfaceSchema,
})

export const getV1CmsPageSearchHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CmsDataPageSearchResultsInterfaceSchema,
})

export const putV1CmsPageIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ page: CmsDataPageInterfaceSchema }),
  response: CmsDataPageInterfaceSchema,
})

export const getV1CmsPagePageIdHandler = defineHandler({
  param: z.object({
    pageId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CmsDataPageInterfaceSchema,
})

export const deleteV1CmsPagePageIdHandler = defineHandler({
  param: z.object({
    pageId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const getV1CompanyIndexHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CompanyDataCompanySearchResultsInterfaceSchema,
})

export const postV1CompanyIndexHandler = defineHandler({
  json: z.object({ company: CompanyDataCompanyInterfaceSchema }),
  response: CompanyDataCompanyInterfaceSchema,
})

export const putV1CompanyAssignRolesHandler = defineHandler({
  json: z.object({ roles: z.array(CompanyDataRoleInterfaceSchema), userId: z.int() }),
  response: z.boolean(),
})

export const getV1CompanyRoleIndexHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CompanyDataRoleSearchResultsInterfaceSchema,
})

export const postV1CompanyRoleIndexHandler = defineHandler({
  json: z.object({ role: CompanyDataRoleInterfaceSchema }),
  response: CompanyDataRoleInterfaceSchema,
})

export const putV1CompanyRoleIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ role: CompanyDataRoleInterfaceSchema }),
  response: CompanyDataRoleInterfaceSchema,
})

export const getV1CompanyRoleRoleIdHandler = defineHandler({
  param: z.object({
    roleId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CompanyDataRoleInterfaceSchema,
})

export const deleteV1CompanyRoleRoleIdHandler = defineHandler({
  param: z.object({
    roleId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1CompanyRoleRoleIdUsersHandler = defineHandler({
  param: z.object({
    roleId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(CustomerDataCustomerInterfaceSchema),
})

export const getV1CompanyCompanyIdHandler = defineHandler({
  param: z.object({
    companyId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CompanyDataCompanyInterfaceSchema,
})

export const putV1CompanyCompanyIdHandler = defineHandler({
  param: z.object({ companyId: z.string() }),
  json: z.object({ company: CompanyDataCompanyInterfaceSchema }),
  response: CompanyDataCompanyInterfaceSchema,
})

export const deleteV1CompanyCompanyIdHandler = defineHandler({
  param: z.object({
    companyId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1CompanyCreditsIndexHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CompanyCreditDataCreditLimitSearchResultsInterfaceSchema,
})

export const getV1CompanyCreditsCompanyCompanyIdHandler = defineHandler({
  param: z.object({
    companyId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CompanyCreditDataCreditLimitInterfaceSchema,
})

export const getV1CompanyCreditsHistoryHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CompanyCreditDataHistorySearchResultsInterfaceSchema,
})

export const putV1CompanyCreditsHistoryHistoryIdHandler = defineHandler({
  param: z.object({
    historyId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    comment: z.string().meta({ description: '[optional]' }).exactOptional(),
    purchaseOrder: z.string().meta({ description: '[optional]' }).exactOptional(),
  }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const getV1CompanyCreditsCreditIdHandler = defineHandler({
  param: z.object({
    creditId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ reload: z.stringbool().exactOptional() }),
  response: CompanyCreditDataCreditLimitInterfaceSchema,
})

export const postV1CompanyCreditsCreditIdDecreaseBalanceHandler = defineHandler({
  param: z.object({
    creditId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    comment: z.string().meta({ description: '[optional]' }).exactOptional(),
    currency: z.string(),
    operationType: z.int(),
    options: CompanyCreditDataCreditBalanceOptionsInterfaceSchema.exactOptional(),
    value: z.number(),
  }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const postV1CompanyCreditsCreditIdIncreaseBalanceHandler = defineHandler({
  param: z.object({
    creditId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    comment: z.string().meta({ description: '[optional]' }).exactOptional(),
    currency: z.string(),
    operationType: z.int(),
    options: CompanyCreditDataCreditBalanceOptionsInterfaceSchema.exactOptional(),
    value: z.number(),
  }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const putV1CompanyCreditsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ creditLimit: CompanyCreditDataCreditLimitInterfaceSchema }),
  response: CompanyCreditDataCreditLimitInterfaceSchema,
})

export const putV1ConfigurableProductsVariationHandler = defineHandler({
  json: z.object({
    options: z.array(ConfigurableProductDataOptionInterfaceSchema),
    product: CatalogDataProductInterfaceSchema,
  }),
  response: z.array(CatalogDataProductInterfaceSchema),
})

export const postV1ConfigurableProductsSkuChildHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  json: z.object({ childSku: z.string() }),
  response: z.boolean(),
})

export const getV1ConfigurableProductsSkuChildrenHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  response: z.array(CatalogDataProductInterfaceSchema),
})

export const deleteV1ConfigurableProductsSkuChildrenChildSkuHandler = defineHandler({
  param: z.object({ sku: z.string(), childSku: z.string() }),
  response: z.boolean(),
})

export const postV1ConfigurableProductsSkuOptionsHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  json: z.object({ option: ConfigurableProductDataOptionInterfaceSchema }),
  response: z.int(),
})

export const getV1ConfigurableProductsSkuOptionsAllHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  response: z.array(ConfigurableProductDataOptionInterfaceSchema),
})

export const getV1ConfigurableProductsSkuOptionsIdHandler = defineHandler({
  param: z.object({
    sku: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ConfigurableProductDataOptionInterfaceSchema,
})

export const putV1ConfigurableProductsSkuOptionsIdHandler = defineHandler({
  param: z.object({ sku: z.string(), id: z.string() }),
  json: z.object({ option: ConfigurableProductDataOptionInterfaceSchema }),
  response: z.int(),
})

export const deleteV1ConfigurableProductsSkuOptionsIdHandler = defineHandler({
  param: z.object({
    sku: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const postV1CouponsHandler = defineHandler({
  json: z.object({ coupon: SalesRuleDataCouponInterfaceSchema }),
  response: SalesRuleDataCouponInterfaceSchema,
})

export const postV1CouponsDeleteByCodesHandler = defineHandler({
  json: z.object({ codes: z.array(z.string()), ignoreInvalidCoupons: z.boolean().exactOptional() }),
  response: SalesRuleDataCouponMassDeleteResultInterfaceSchema,
})

export const postV1CouponsDeleteByIdsHandler = defineHandler({
  json: z.object({ ids: z.array(z.int()), ignoreInvalidCoupons: z.boolean().exactOptional() }),
  response: SalesRuleDataCouponMassDeleteResultInterfaceSchema,
})

export const postV1CouponsGenerateHandler = defineHandler({
  json: z.object({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema }),
  response: z.array(z.string()),
})

export const getV1CouponsSearchHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SalesRuleDataCouponSearchResultInterfaceSchema,
})

export const getV1CouponsCouponIdHandler = defineHandler({
  param: z.object({
    couponId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SalesRuleDataCouponInterfaceSchema,
})

export const putV1CouponsCouponIdHandler = defineHandler({
  param: z.object({ couponId: z.string() }),
  json: z.object({ coupon: SalesRuleDataCouponInterfaceSchema }),
  response: SalesRuleDataCouponInterfaceSchema,
})

export const deleteV1CouponsCouponIdHandler = defineHandler({
  param: z.object({
    couponId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const postV1CreditmemoHandler = defineHandler({
  json: z.object({ entity: SalesDataCreditmemoInterfaceSchema }),
  response: SalesDataCreditmemoInterfaceSchema,
})

export const postV1CreditmemoRefundHandler = defineHandler({
  json: z.object({
    creditmemo: SalesDataCreditmemoInterfaceSchema,
    offlineRequested: z.boolean().exactOptional(),
  }),
  response: SalesDataCreditmemoInterfaceSchema,
})

export const getV1CreditmemoIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SalesDataCreditmemoInterfaceSchema,
})

export const putV1CreditmemoIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1CreditmemoIdCommentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SalesDataCreditmemoCommentSearchResultInterfaceSchema,
})

export const postV1CreditmemoIdCommentsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ entity: SalesDataCreditmemoCommentInterfaceSchema }),
  response: SalesDataCreditmemoCommentInterfaceSchema,
})

export const postV1CreditmemoIdEmailsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1CreditmemosHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SalesDataCreditmemoSearchResultInterfaceSchema,
})

export const postV1CustomerGroupsHandler = defineHandler({
  json: z.object({ group: CustomerDataGroupInterfaceSchema }),
  response: CustomerDataGroupInterfaceSchema,
})

export const getV1CustomerGroupsDefaultHandler = defineHandler({
  query: z.object({
    storeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CustomerDataGroupInterfaceSchema,
})

export const putV1CustomerGroupsDefaultIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.int(),
})

export const getV1CustomerGroupsDefaultStoreIdHandler = defineHandler({
  param: z.object({
    storeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CustomerDataGroupInterfaceSchema,
})

export const getV1CustomerGroupsSearchHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CustomerDataGroupSearchResultsInterfaceSchema,
})

export const getV1CustomerGroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CustomerDataGroupInterfaceSchema,
})

export const putV1CustomerGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ group: CustomerDataGroupInterfaceSchema }),
  response: CustomerDataGroupInterfaceSchema,
})

export const deleteV1CustomerGroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const getV1CustomerGroupsIdPermissionsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const postV1CustomersHandler = defineHandler({
  json: z.object({
    customer: CustomerDataCustomerInterfaceSchema,
    password: z.string().exactOptional(),
    redirectUrl: z.string().exactOptional(),
  }),
  response: CustomerDataCustomerInterfaceSchema,
})

export const getV1CustomersAddressesAddressIdHandler = defineHandler({
  param: z.object({
    addressId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CustomerDataAddressInterfaceSchema,
})

export const postV1CustomersConfirmHandler = defineHandler({
  json: z.object({
    email: z.string(),
    redirectUrl: z.string().exactOptional(),
    websiteId: z.int(),
  }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const postV1CustomersIsEmailAvailableHandler = defineHandler({
  json: z.object({
    customerEmail: z.string(),
    websiteId: z
      .int()
      .meta({ description: 'If not set, will use the current websiteId' })
      .exactOptional(),
  }),
  response: z.boolean(),
})

export const getV1CustomersMeHandler = defineHandler({
  response: CustomerDataCustomerInterfaceSchema,
})

export const putV1CustomersMeHandler = defineHandler({
  json: z.object({
    customer: CustomerDataCustomerInterfaceSchema,
    passwordHash: z.string().exactOptional(),
  }),
  response: CustomerDataCustomerInterfaceSchema,
})

export const putV1CustomersMeActivateHandler = defineHandler({
  json: z.object({ confirmationKey: z.string() }),
  response: CustomerDataCustomerInterfaceSchema,
})

export const getV1CustomersMeBillingAddressHandler = defineHandler({
  response: CustomerDataAddressInterfaceSchema,
})

export const putV1CustomersMePasswordHandler = defineHandler({
  json: z.object({ currentPassword: z.string(), newPassword: z.string() }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const getV1CustomersMeShippingAddressHandler = defineHandler({
  response: CustomerDataAddressInterfaceSchema,
})

export const putV1CustomersPasswordHandler = defineHandler({
  json: z.object({ email: z.string(), template: z.string(), websiteId: z.int().exactOptional() }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const postV1CustomersResetPasswordHandler = defineHandler({
  json: z.object({
    email: z
      .string()
      .meta({
        description: 'If empty value given then the customer will be matched by the RP token.',
      }),
    newPassword: z.string(),
    resetToken: z.string(),
  }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const getV1CustomersSearchHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CustomerDataCustomerSearchResultsInterfaceSchema,
})

export const putV1CustomersValidateHandler = defineHandler({
  json: z.object({ customer: CustomerDataCustomerInterfaceSchema }),
  response: CustomerDataValidationResultsInterfaceSchema,
})

export const getV1CustomersCustomerIdHandler = defineHandler({
  param: z.object({
    customerId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CustomerDataCustomerInterfaceSchema,
})

export const putV1CustomersCustomerIdHandler = defineHandler({
  param: z.object({ customerId: z.string() }),
  json: z.object({
    customer: CustomerDataCustomerInterfaceSchema,
    passwordHash: z.string().exactOptional(),
  }),
  response: CustomerDataCustomerInterfaceSchema,
})

export const deleteV1CustomersCustomerIdHandler = defineHandler({
  param: z.object({
    customerId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const getV1CustomersCustomerIdBillingAddressHandler = defineHandler({
  param: z.object({
    customerId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CustomerDataAddressInterfaceSchema,
})

export const postV1CustomersCustomerIdCartsHandler = defineHandler({
  param: z.object({
    customerId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z
    .int()
    .meta({
      description:
        'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
    }),
})

export const getV1CustomersCustomerIdConfirmHandler = defineHandler({
  param: z.object({
    customerId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.string(),
})

export const getV1CustomersCustomerIdPasswordResetLinkTokenResetPasswordLinkTokenHandler =
  defineHandler({
    param: z.object({
      customerId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      resetPasswordLinkToken: z.string(),
    }),
    response: z.boolean().meta({ description: 'True if the token is valid' }),
  })

export const getV1CustomersCustomerIdPermissionsReadonlyHandler = defineHandler({
  param: z.object({
    customerId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1CustomersCustomerIdShippingAddressHandler = defineHandler({
  param: z.object({
    customerId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CustomerDataAddressInterfaceSchema,
})

export const putV1CustomersEmailActivateHandler = defineHandler({
  param: z.object({ email: z.string() }),
  json: z.object({ confirmationKey: z.string() }),
  response: CustomerDataCustomerInterfaceSchema,
})

export const getV1DirectoryCountriesHandler = defineHandler({
  response: z.array(DirectoryDataCountryInformationInterfaceSchema),
})

export const getV1DirectoryCountriesCountryIdHandler = defineHandler({
  param: z.object({ countryId: z.string() }),
  response: DirectoryDataCountryInformationInterfaceSchema,
})

export const getV1DirectoryCurrencyHandler = defineHandler({
  response: DirectoryDataCurrencyInformationInterfaceSchema,
})

export const postV1EavAttributeSetsHandler = defineHandler({
  json: z.object({
    attributeSet: EavDataAttributeSetInterfaceSchema,
    entityTypeCode: z.string(),
    skeletonId: z.int(),
  }),
  response: EavDataAttributeSetInterfaceSchema,
})

export const getV1EavAttributeSetsListHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: EavDataAttributeSetSearchResultsInterfaceSchema,
})

export const getV1EavAttributeSetsAttributeSetIdHandler = defineHandler({
  param: z.object({
    attributeSetId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: EavDataAttributeSetInterfaceSchema,
})

export const putV1EavAttributeSetsAttributeSetIdHandler = defineHandler({
  param: z.object({ attributeSetId: z.string() }),
  json: z.object({ attributeSet: EavDataAttributeSetInterfaceSchema }),
  response: EavDataAttributeSetInterfaceSchema,
})

export const deleteV1EavAttributeSetsAttributeSetIdHandler = defineHandler({
  param: z.object({
    attributeSetId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1GiftWrappingsHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GiftWrappingDataWrappingSearchResultsInterfaceSchema,
})

export const postV1GiftWrappingsHandler = defineHandler({
  json: z.object({
    data: GiftWrappingDataWrappingInterfaceSchema,
    storeId: z.int().exactOptional(),
  }),
  response: GiftWrappingDataWrappingInterfaceSchema,
})

export const getV1GiftWrappingsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    storeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GiftWrappingDataWrappingInterfaceSchema,
})

export const deleteV1GiftWrappingsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const putV1GiftWrappingsWrappingIdHandler = defineHandler({
  param: z.object({ wrappingId: z.string() }),
  json: z.object({
    data: GiftWrappingDataWrappingInterfaceSchema,
    storeId: z.int().exactOptional(),
  }),
  response: GiftWrappingDataWrappingInterfaceSchema,
})

export const postV1GiftregistryMineEstimateShippingMethodsHandler = defineHandler({
  json: z.object({ registryId: z.int().meta({ description: 'The estimate registry id' }) }),
  response: z
    .array(QuoteDataShippingMethodInterfaceSchema)
    .meta({ description: 'An array of shipping methods.' }),
})

export const postV1GuestCartsHandler = defineHandler({
  response: z.string().meta({ description: 'Cart ID.' }),
})

export const getV1GuestCartsCartIdHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  response: QuoteDataCartInterfaceSchema,
})

export const putV1GuestCartsCartIdHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({
    customerId: z.int().meta({ description: 'The customer ID.' }),
    storeId: z.int(),
  }),
  response: z.boolean(),
})

export const getV1GuestCartsCartIdBillingAddressHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  response: QuoteDataAddressInterfaceSchema,
})

export const postV1GuestCartsCartIdBillingAddressHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({
    address: QuoteDataAddressInterfaceSchema,
    useForShipping: z.boolean().exactOptional(),
  }),
  response: z.int().meta({ description: 'Address ID.' }),
})

export const postV1GuestCartsCartIdCheckoutFieldsHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ serviceSelection: z.array(FrameworkAttributeInterfaceSchema) }),
})

export const putV1GuestCartsCartIdCollectTotalsHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({
    additionalData: QuoteDataTotalsAdditionalDataInterfaceSchema.exactOptional(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
    shippingCarrierCode: z.string().meta({ description: 'The carrier code.' }).exactOptional(),
    shippingMethodCode: z
      .string()
      .meta({ description: 'The shipping method code.' })
      .exactOptional(),
  }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const putV1GuestCartsCartIdCollectionPointSearchRequestHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ countryId: z.string(), postcode: z.string() }),
  response: TemandoShippingDataCollectionPointSearchRequestInterfaceSchema,
})

export const deleteV1GuestCartsCartIdCollectionPointSearchRequestHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  response: z.boolean(),
})

export const getV1GuestCartsCartIdCollectionPointSearchResultHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  response: z.array(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema),
})

export const postV1GuestCartsCartIdCollectionPointSelectHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ entityId: z.int() }),
  response: z.boolean(),
})

export const getV1GuestCartsCartIdCouponsHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  response: z.string().meta({ description: 'The coupon code data.' }),
})

export const deleteV1GuestCartsCartIdCouponsHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  response: z.boolean(),
})

export const putV1GuestCartsCartIdCouponsCouponCodeHandler = defineHandler({
  param: z.object({ cartId: z.string(), couponCode: z.string() }),
  response: z.boolean(),
})

export const postV1GuestCartsCartIdDeliveryOptionHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ selectedOption: z.string() }),
})

export const postV1GuestCartsCartIdEstimateShippingMethodsHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ address: QuoteDataAddressInterfaceSchema }),
  response: z
    .array(QuoteDataShippingMethodInterfaceSchema)
    .meta({ description: 'An array of shipping methods' }),
})

export const getV1GuestCartsCartIdGiftMessageHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  response: GiftMessageDataMessageInterfaceSchema,
})

export const postV1GuestCartsCartIdGiftMessageHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
  response: z.boolean(),
})

export const getV1GuestCartsCartIdGiftMessageItemIdHandler = defineHandler({
  param: z.object({
    cartId: z.string(),
    itemId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: GiftMessageDataMessageInterfaceSchema,
})

export const postV1GuestCartsCartIdGiftMessageItemIdHandler = defineHandler({
  param: z.object({
    cartId: z.string(),
    itemId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
  response: z.boolean(),
})

export const getV1GuestCartsCartIdItemsHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  response: z.array(QuoteDataCartItemInterfaceSchema).meta({ description: 'Array of items.' }),
})

export const postV1GuestCartsCartIdItemsHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  response: QuoteDataCartItemInterfaceSchema,
})

export const putV1GuestCartsCartIdItemsItemIdHandler = defineHandler({
  param: z.object({ cartId: z.string(), itemId: z.string() }),
  json: z.object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  response: QuoteDataCartItemInterfaceSchema,
})

export const deleteV1GuestCartsCartIdItemsItemIdHandler = defineHandler({
  param: z.object({
    cartId: z.string(),
    itemId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const putV1GuestCartsCartIdOrderHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ paymentMethod: QuoteDataPaymentInterfaceSchema.exactOptional() }),
  response: z.int().meta({ description: 'Order ID.' }),
})

export const getV1GuestCartsCartIdPaymentInformationHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  response: CheckoutDataPaymentDetailsInterfaceSchema,
})

export const postV1GuestCartsCartIdPaymentInformationHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({
    billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
    email: z.string(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  response: z.int().meta({ description: 'Order ID.' }),
})

export const getV1GuestCartsCartIdPaymentMethodsHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  response: z
    .array(QuoteDataPaymentMethodInterfaceSchema)
    .meta({ description: 'Array of payment methods.' }),
})

export const getV1GuestCartsCartIdSelectedPaymentMethodHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  response: QuoteDataPaymentInterfaceSchema,
})

export const putV1GuestCartsCartIdSelectedPaymentMethodHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ method: QuoteDataPaymentInterfaceSchema }),
  response: z.int().meta({ description: 'Payment method ID.' }),
})

export const postV1GuestCartsCartIdSetPaymentInformationHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({
    billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
    email: z.string(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  response: z.int().meta({ description: 'Order ID.' }),
})

export const postV1GuestCartsCartIdShippingInformationHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
  response: CheckoutDataPaymentDetailsInterfaceSchema,
})

export const getV1GuestCartsCartIdShippingMethodsHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  response: z
    .array(QuoteDataShippingMethodInterfaceSchema)
    .meta({ description: 'An array of shipping methods.' }),
})

export const getV1GuestCartsCartIdTotalsHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const postV1GuestCartsCartIdTotalsInformationHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const postV1GuestGiftregistryCartIdEstimateShippingMethodsHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ registryId: z.int().meta({ description: 'The estimate registry id' }) }),
  response: z
    .array(QuoteDataShippingMethodInterfaceSchema)
    .meta({ description: 'An array of shipping methods.' }),
})

export const putV1HierarchyMoveIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ newParentId: z.int() }),
})

export const getV1HierarchyIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(CompanyDataHierarchyInterfaceSchema),
})

export const postV1IntegrationAdminTokenHandler = defineHandler({
  json: z.object({ password: z.string(), username: z.string() }),
  response: z.string().meta({ description: 'Token created' }),
})

export const postV1IntegrationCustomerTokenHandler = defineHandler({
  json: z.object({ password: z.string(), username: z.string() }),
  response: z.string().meta({ description: 'Token created' }),
})

export const postV1InvoiceInvoiceIdRefundHandler = defineHandler({
  param: z.object({
    invoiceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    appendComment: z.boolean().exactOptional(),
    arguments: SalesDataCreditmemoCreationArgumentsInterfaceSchema.exactOptional(),
    comment: SalesDataCreditmemoCommentCreationInterfaceSchema.exactOptional(),
    isOnline: z.boolean().exactOptional(),
    items: z.array(SalesDataCreditmemoItemCreationInterfaceSchema).exactOptional(),
    notify: z.boolean().exactOptional(),
  }),
  response: z.int(),
})

export const getV1InvoicesHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SalesDataInvoiceSearchResultInterfaceSchema,
})

export const postV1InvoicesIndexHandler = defineHandler({
  json: z.object({ entity: SalesDataInvoiceInterfaceSchema }),
  response: SalesDataInvoiceInterfaceSchema,
})

export const postV1InvoicesCommentsHandler = defineHandler({
  json: z.object({ entity: SalesDataInvoiceCommentInterfaceSchema }),
  response: SalesDataInvoiceCommentInterfaceSchema,
})

export const getV1InvoicesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SalesDataInvoiceInterfaceSchema,
})

export const postV1InvoicesIdCaptureHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.string(),
})

export const getV1InvoicesIdCommentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SalesDataInvoiceCommentSearchResultInterfaceSchema,
})

export const postV1InvoicesIdEmailsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const postV1InvoicesIdVoidHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1ModulesHandler = defineHandler({ response: z.array(z.string()) })

export const getV1NegotiableCartsCartIdBillingAddressHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: QuoteDataAddressInterfaceSchema,
})

export const postV1NegotiableCartsCartIdBillingAddressHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    address: QuoteDataAddressInterfaceSchema,
    useForShipping: z.boolean().exactOptional(),
  }),
  response: z.int().meta({ description: 'Address ID.' }),
})

export const deleteV1NegotiableCartsCartIdCouponsHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const putV1NegotiableCartsCartIdCouponsCouponCodeHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    couponCode: z.string(),
  }),
  response: z.boolean(),
})

export const postV1NegotiableCartsCartIdEstimateShippingMethodsHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({ address: QuoteDataAddressInterfaceSchema }),
  response: z
    .array(QuoteDataShippingMethodInterfaceSchema)
    .meta({ description: 'An array of shipping methods' }),
})

export const postV1NegotiableCartsCartIdEstimateShippingMethodsByAddressIdHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ addressId: z.int().meta({ description: 'The estimate address id' }) }),
  response: z
    .array(QuoteDataShippingMethodInterfaceSchema)
    .meta({ description: 'An array of shipping methods.' }),
})

export const postV1NegotiableCartsCartIdGiftCardsHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
  response: z.boolean(),
})

export const deleteV1NegotiableCartsCartIdGiftCardsGiftCardCodeHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    giftCardCode: z.string(),
  }),
  response: z.boolean(),
})

export const getV1NegotiableCartsCartIdPaymentInformationHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CheckoutDataPaymentDetailsInterfaceSchema,
})

export const postV1NegotiableCartsCartIdPaymentInformationHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  response: z.int().meta({ description: 'Order ID.' }),
})

export const postV1NegotiableCartsCartIdSetPaymentInformationHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  response: z.int().meta({ description: 'Order ID.' }),
})

export const postV1NegotiableCartsCartIdShippingInformationHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
  response: CheckoutDataPaymentDetailsInterfaceSchema,
})

export const getV1NegotiableCartsCartIdTotalsHandler = defineHandler({
  param: z.object({
    cartId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const getV1NegotiableQuoteAttachmentContentHandler = defineHandler({
  query: z.object({
    attachmentIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      ),
    ),
  }),
  response: z.array(NegotiableQuoteDataAttachmentContentInterfaceSchema),
})

export const postV1NegotiableQuoteDeclineHandler = defineHandler({
  json: z.object({ quoteId: z.int(), reason: z.string() }),
  response: z.boolean(),
})

export const postV1NegotiableQuotePricesUpdatedHandler = defineHandler({
  json: z.object({ quoteIds: z.array(z.int()) }),
  response: z.boolean(),
})

export const postV1NegotiableQuoteRequestHandler = defineHandler({
  json: z.object({
    comment: z.string().exactOptional(),
    files: z.array(NegotiableQuoteDataAttachmentContentInterfaceSchema).exactOptional(),
    quoteId: z.int(),
    quoteName: z.string(),
  }),
  response: z.boolean(),
})

export const postV1NegotiableQuoteSubmitToCustomerHandler = defineHandler({
  json: z.object({
    comment: z.string().exactOptional(),
    files: z.array(NegotiableQuoteDataAttachmentContentInterfaceSchema).exactOptional(),
    quoteId: z.int(),
  }),
  response: z.boolean(),
})

export const putV1NegotiableQuoteQuoteIdHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: z.object({ quote: QuoteDataCartInterfaceSchema }),
})

export const getV1NegotiableQuoteQuoteIdCommentsHandler = defineHandler({
  param: z.object({
    quoteId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z
    .array(NegotiableQuoteDataCommentInterfaceSchema)
    .meta({ description: 'An array of quote comments.' }),
})

export const putV1NegotiableQuoteQuoteIdShippingMethodHandler = defineHandler({
  param: z.object({
    quoteId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ shippingMethod: z.string().meta({ description: 'The shipping method code.' }) }),
  response: z.boolean(),
})

export const postV1OrderOrderIdInvoiceHandler = defineHandler({
  param: z.object({
    orderId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    appendComment: z.boolean().exactOptional(),
    arguments: SalesDataInvoiceCreationArgumentsInterfaceSchema.exactOptional(),
    capture: z.boolean().exactOptional(),
    comment: SalesDataInvoiceCommentCreationInterfaceSchema.exactOptional(),
    items: z.array(SalesDataInvoiceItemCreationInterfaceSchema).exactOptional(),
    notify: z.boolean().exactOptional(),
  }),
  response: z.int(),
})

export const postV1OrderOrderIdRefundHandler = defineHandler({
  param: z.object({
    orderId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    appendComment: z.boolean().exactOptional(),
    arguments: SalesDataCreditmemoCreationArgumentsInterfaceSchema.exactOptional(),
    comment: SalesDataCreditmemoCommentCreationInterfaceSchema.exactOptional(),
    items: z.array(SalesDataCreditmemoItemCreationInterfaceSchema).exactOptional(),
    notify: z.boolean().exactOptional(),
  }),
  response: z.int(),
})

export const postV1OrderOrderIdShipHandler = defineHandler({
  param: z.object({
    orderId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    appendComment: z.boolean().exactOptional(),
    arguments: SalesDataShipmentCreationArgumentsInterfaceSchema.exactOptional(),
    comment: SalesDataShipmentCommentCreationInterfaceSchema.exactOptional(),
    items: z.array(SalesDataShipmentItemCreationInterfaceSchema).exactOptional(),
    notify: z.boolean().exactOptional(),
    packages: z.array(SalesDataShipmentPackageCreationInterfaceSchema).exactOptional(),
    tracks: z.array(SalesDataShipmentTrackCreationInterfaceSchema).exactOptional(),
  }),
  response: z.int().meta({ description: 'Id of created Shipment.' }),
})

export const getV1OrdersHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SalesDataOrderSearchResultInterfaceSchema,
})

export const postV1OrdersIndexHandler = defineHandler({
  json: z.object({ entity: SalesDataOrderInterfaceSchema }),
  response: SalesDataOrderInterfaceSchema,
})

export const putV1OrdersCreateHandler = defineHandler({
  json: z.object({ entity: SalesDataOrderInterfaceSchema }),
  response: SalesDataOrderInterfaceSchema,
})

export const getV1OrdersItemsHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SalesDataOrderItemSearchResultInterfaceSchema,
})

export const getV1OrdersItemsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SalesDataOrderItemInterfaceSchema,
})

export const getV1OrdersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SalesDataOrderInterfaceSchema,
})

export const postV1OrdersIdCancelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1OrdersIdCommentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SalesDataOrderStatusHistorySearchResultInterfaceSchema,
})

export const postV1OrdersIdCommentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ statusHistory: SalesDataOrderStatusHistoryInterfaceSchema }),
  response: z.boolean(),
})

export const postV1OrdersIdEmailsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const postV1OrdersIdHoldHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1OrdersIdStatusesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.string().meta({ description: 'Order status.' }),
})

export const postV1OrdersIdUnholdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const putV1OrdersParentIdHandler = defineHandler({
  param: z.object({ parent_id: z.string() }),
  json: z.object({ entity: SalesDataOrderAddressInterfaceSchema }),
  response: SalesDataOrderAddressInterfaceSchema,
})

export const getV1ProductsHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CatalogDataProductSearchResultsInterfaceSchema,
})

export const postV1ProductsHandler = defineHandler({
  json: z.object({
    product: CatalogDataProductInterfaceSchema,
    saveOptions: z.boolean().exactOptional(),
  }),
  response: CatalogDataProductInterfaceSchema,
})

export const getV1ProductsRenderInfoHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    storeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    currencyCode: z.string(),
  }),
  response: CatalogDataProductRenderSearchResultsInterfaceSchema,
})

export const postV1ProductsAttributeSetsHandler = defineHandler({
  json: z.object({ attributeSet: EavDataAttributeSetInterfaceSchema, skeletonId: z.int() }),
  response: EavDataAttributeSetInterfaceSchema,
})

export const postV1ProductsAttributeSetsAttributesHandler = defineHandler({
  json: z.object({
    attributeCode: z.string(),
    attributeGroupId: z.int(),
    attributeSetId: z.int(),
    sortOrder: z.int(),
  }),
  response: z.int(),
})

export const postV1ProductsAttributeSetsGroupsHandler = defineHandler({
  json: z.object({ group: EavDataAttributeGroupInterfaceSchema }),
  response: EavDataAttributeGroupInterfaceSchema,
})

export const getV1ProductsAttributeSetsGroupsListHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: EavDataAttributeGroupSearchResultsInterfaceSchema,
})

export const deleteV1ProductsAttributeSetsGroupsGroupIdHandler = defineHandler({
  param: z.object({
    groupId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1ProductsAttributeSetsSetsListHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: EavDataAttributeSetSearchResultsInterfaceSchema,
})

export const getV1ProductsAttributeSetsAttributeSetIdHandler = defineHandler({
  param: z.object({
    attributeSetId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: EavDataAttributeSetInterfaceSchema,
})

export const putV1ProductsAttributeSetsAttributeSetIdHandler = defineHandler({
  param: z.object({ attributeSetId: z.string() }),
  json: z.object({ attributeSet: EavDataAttributeSetInterfaceSchema }),
  response: EavDataAttributeSetInterfaceSchema,
})

export const deleteV1ProductsAttributeSetsAttributeSetIdHandler = defineHandler({
  param: z.object({
    attributeSetId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1ProductsAttributeSetsAttributeSetIdAttributesHandler = defineHandler({
  param: z.object({ attributeSetId: z.string() }),
  response: z.array(CatalogDataProductAttributeInterfaceSchema),
})

export const deleteV1ProductsAttributeSetsAttributeSetIdAttributesAttributeCodeHandler =
  defineHandler({
    param: z.object({ attributeSetId: z.string(), attributeCode: z.string() }),
    response: z.boolean(),
  })

export const putV1ProductsAttributeSetsAttributeSetIdGroupsHandler = defineHandler({
  param: z.object({ attributeSetId: z.string() }),
  json: z.object({ group: EavDataAttributeGroupInterfaceSchema }),
  response: EavDataAttributeGroupInterfaceSchema,
})

export const getV1ProductsAttributesHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CatalogDataProductAttributeSearchResultsInterfaceSchema,
})

export const postV1ProductsAttributesHandler = defineHandler({
  json: z.object({ attribute: CatalogDataProductAttributeInterfaceSchema }),
  response: CatalogDataProductAttributeInterfaceSchema,
})

export const getV1ProductsAttributesTypesHandler = defineHandler({
  response: z.array(CatalogDataProductAttributeTypeInterfaceSchema),
})

export const getV1ProductsAttributesAttributeCodeHandler = defineHandler({
  param: z.object({ attributeCode: z.string() }),
  response: CatalogDataProductAttributeInterfaceSchema,
})

export const putV1ProductsAttributesAttributeCodeHandler = defineHandler({
  param: z.object({ attributeCode: z.string() }),
  json: z.object({ attribute: CatalogDataProductAttributeInterfaceSchema }),
  response: CatalogDataProductAttributeInterfaceSchema,
})

export const deleteV1ProductsAttributesAttributeCodeHandler = defineHandler({
  param: z.object({ attributeCode: z.string() }),
  response: z.boolean(),
})

export const getV1ProductsAttributesAttributeCodeOptionsHandler = defineHandler({
  param: z.object({ attributeCode: z.string() }),
  response: z.array(EavDataAttributeOptionInterfaceSchema),
})

export const postV1ProductsAttributesAttributeCodeOptionsHandler = defineHandler({
  param: z.object({ attributeCode: z.string() }),
  json: z.object({ option: EavDataAttributeOptionInterfaceSchema }),
  response: z.boolean(),
})

export const deleteV1ProductsAttributesAttributeCodeOptionsOptionIdHandler = defineHandler({
  param: z.object({ attributeCode: z.string(), optionId: z.string() }),
  response: z.boolean(),
})

export const postV1ProductsBasePricesHandler = defineHandler({
  json: z.object({ prices: z.array(CatalogDataBasePriceInterfaceSchema) }),
  response: z.array(CatalogDataPriceUpdateResultInterfaceSchema),
})

export const postV1ProductsBasePricesInformationHandler = defineHandler({
  json: z.object({ skus: z.array(z.string()) }),
  response: z.array(CatalogDataBasePriceInterfaceSchema),
})

export const postV1ProductsCostHandler = defineHandler({
  json: z.object({ prices: z.array(CatalogDataCostInterfaceSchema) }),
  response: z.array(CatalogDataPriceUpdateResultInterfaceSchema),
})

export const postV1ProductsCostDeleteHandler = defineHandler({
  json: z.object({ skus: z.array(z.string()) }),
  response: z.boolean().meta({ description: 'Will return True if deleted.' }),
})

export const postV1ProductsCostInformationHandler = defineHandler({
  json: z.object({ skus: z.array(z.string()) }),
  response: z.array(CatalogDataCostInterfaceSchema),
})

export const deleteV1ProductsDownloadableLinksSamplesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const deleteV1ProductsDownloadableLinksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1ProductsLinksTypesHandler = defineHandler({
  response: z.array(CatalogDataProductLinkTypeInterfaceSchema),
})

export const getV1ProductsLinksTypeAttributesHandler = defineHandler({
  param: z.object({ type: z.string() }),
  response: z.array(CatalogDataProductLinkAttributeInterfaceSchema),
})

export const getV1ProductsMediaTypesAttributeSetNameHandler = defineHandler({
  param: z.object({ attributeSetName: z.string() }),
  response: z
    .array(CatalogDataProductAttributeInterfaceSchema)
    .meta({ description: 'list of media attributes' }),
})

export const postV1ProductsOptionsHandler = defineHandler({
  json: z.object({ option: CatalogDataProductCustomOptionInterfaceSchema }),
  response: CatalogDataProductCustomOptionInterfaceSchema,
})

export const getV1ProductsOptionsTypesHandler = defineHandler({
  response: z.array(CatalogDataProductCustomOptionTypeInterfaceSchema),
})

export const putV1ProductsOptionsOptionIdHandler = defineHandler({
  param: z.object({ optionId: z.string() }),
  json: z.object({ option: CatalogDataProductCustomOptionInterfaceSchema }),
  response: CatalogDataProductCustomOptionInterfaceSchema,
})

export const postV1ProductsSpecialPriceHandler = defineHandler({
  json: z.object({ prices: z.array(CatalogDataSpecialPriceInterfaceSchema) }),
  response: z.array(CatalogDataPriceUpdateResultInterfaceSchema),
})

export const postV1ProductsSpecialPriceDeleteHandler = defineHandler({
  json: z.object({ prices: z.array(CatalogDataSpecialPriceInterfaceSchema) }),
  response: z.array(CatalogDataPriceUpdateResultInterfaceSchema),
})

export const postV1ProductsSpecialPriceInformationHandler = defineHandler({
  json: z.object({ skus: z.array(z.string()) }),
  response: z.array(CatalogDataSpecialPriceInterfaceSchema),
})

export const putV1ProductsTierPricesHandler = defineHandler({
  json: z.object({ prices: z.array(CatalogDataTierPriceInterfaceSchema) }),
  response: z.array(CatalogDataPriceUpdateResultInterfaceSchema),
})

export const postV1ProductsTierPricesHandler = defineHandler({
  json: z.object({ prices: z.array(CatalogDataTierPriceInterfaceSchema) }),
  response: z.array(CatalogDataPriceUpdateResultInterfaceSchema),
})

export const postV1ProductsTierPricesDeleteHandler = defineHandler({
  json: z.object({ prices: z.array(CatalogDataTierPriceInterfaceSchema) }),
  response: z.array(CatalogDataPriceUpdateResultInterfaceSchema),
})

export const postV1ProductsTierPricesInformationHandler = defineHandler({
  json: z.object({ skus: z.array(z.string()) }),
  response: z.array(CatalogDataTierPriceInterfaceSchema),
})

export const getV1ProductsTypesHandler = defineHandler({
  response: z.array(CatalogDataProductTypeInterfaceSchema),
})

export const putV1ProductsProductSkuStockItemsItemIdHandler = defineHandler({
  param: z.object({ productSku: z.string(), itemId: z.string() }),
  json: z.object({ stockItem: CatalogInventoryDataStockItemInterfaceSchema }),
  response: z.int(),
})

export const getV1ProductsSkuHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  query: z.object({
    editMode: z.stringbool().exactOptional(),
    storeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    forceReload: z.stringbool().exactOptional(),
  }),
  response: CatalogDataProductInterfaceSchema,
})

export const putV1ProductsSkuHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  json: z.object({
    product: CatalogDataProductInterfaceSchema,
    saveOptions: z.boolean().exactOptional(),
  }),
  response: CatalogDataProductInterfaceSchema,
})

export const deleteV1ProductsSkuHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  response: z.boolean().meta({ description: 'Will returned True if deleted' }),
})

export const getV1ProductsSkuDownloadableLinksHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  response: z.array(DownloadableDataLinkInterfaceSchema),
})

export const postV1ProductsSkuDownloadableLinksHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  json: z.object({
    isGlobalScopeContent: z.boolean().exactOptional(),
    link: DownloadableDataLinkInterfaceSchema,
  }),
  response: z.int(),
})

export const getV1ProductsSkuDownloadableLinksSamplesHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  response: z.array(DownloadableDataSampleInterfaceSchema),
})

export const postV1ProductsSkuDownloadableLinksSamplesHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  json: z.object({
    isGlobalScopeContent: z.boolean().exactOptional(),
    sample: DownloadableDataSampleInterfaceSchema,
  }),
  response: z.int(),
})

export const putV1ProductsSkuDownloadableLinksSamplesIdHandler = defineHandler({
  param: z.object({ sku: z.string(), id: z.string() }),
  json: z.object({
    isGlobalScopeContent: z.boolean().exactOptional(),
    sample: DownloadableDataSampleInterfaceSchema,
  }),
  response: z.int(),
})

export const putV1ProductsSkuDownloadableLinksIdHandler = defineHandler({
  param: z.object({ sku: z.string(), id: z.string() }),
  json: z.object({
    isGlobalScopeContent: z.boolean().exactOptional(),
    link: DownloadableDataLinkInterfaceSchema,
  }),
  response: z.int(),
})

export const getV1ProductsSkuGroupPricesCustomerGroupIdTiersHandler = defineHandler({
  param: z.object({ sku: z.string(), customerGroupId: z.string() }),
  response: z.array(CatalogDataProductTierPriceInterfaceSchema),
})

export const deleteV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyHandler = defineHandler({
  param: z.object({
    sku: z.string(),
    customerGroupId: z.string(),
    qty: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.boolean(),
})

export const postV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyPricePriceHandler = defineHandler({
  param: z.object({
    sku: z.string(),
    customerGroupId: z.string(),
    price: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    qty: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.boolean(),
})

export const putV1ProductsSkuLinksHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  json: z.object({ entity: CatalogDataProductLinkInterfaceSchema }),
  response: z.boolean(),
})

export const postV1ProductsSkuLinksHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  json: z.object({ items: z.array(CatalogDataProductLinkInterfaceSchema) }),
  response: z.boolean(),
})

export const getV1ProductsSkuLinksTypeHandler = defineHandler({
  param: z.object({ sku: z.string(), type: z.string() }),
  response: z.array(CatalogDataProductLinkInterfaceSchema),
})

export const deleteV1ProductsSkuLinksTypeLinkedProductSkuHandler = defineHandler({
  param: z.object({ sku: z.string(), type: z.string(), linkedProductSku: z.string() }),
  response: z.boolean(),
})

export const getV1ProductsSkuMediaHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  response: z.array(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema),
})

export const postV1ProductsSkuMediaHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  json: z.object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
  response: z.int().meta({ description: 'gallery entry ID' }),
})

export const getV1ProductsSkuMediaEntryIdHandler = defineHandler({
  param: z.object({
    sku: z.string(),
    entryId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
})

export const putV1ProductsSkuMediaEntryIdHandler = defineHandler({
  param: z.object({ sku: z.string(), entryId: z.string() }),
  json: z.object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
  response: z.boolean(),
})

export const deleteV1ProductsSkuMediaEntryIdHandler = defineHandler({
  param: z.object({
    sku: z.string(),
    entryId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1ProductsSkuOptionsHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  response: z.array(CatalogDataProductCustomOptionInterfaceSchema),
})

export const getV1ProductsSkuOptionsOptionIdHandler = defineHandler({
  param: z.object({
    sku: z.string(),
    optionId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CatalogDataProductCustomOptionInterfaceSchema,
})

export const deleteV1ProductsSkuOptionsOptionIdHandler = defineHandler({
  param: z.object({
    sku: z.string(),
    optionId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const putV1ProductsSkuWebsitesHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  json: z.object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
  response: z
    .boolean()
    .meta({ description: 'will returned True if website successfully assigned to product' }),
})

export const postV1ProductsSkuWebsitesHandler = defineHandler({
  param: z.object({ sku: z.string() }),
  json: z.object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
  response: z
    .boolean()
    .meta({ description: 'will returned True if website successfully assigned to product' }),
})

export const deleteV1ProductsSkuWebsitesWebsiteIdHandler = defineHandler({
  param: z.object({
    sku: z.string(),
    websiteId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z
    .boolean()
    .meta({ description: 'will returned True if website successfully unassigned from product' }),
})

export const postV1RequisitionListsHandler = defineHandler({
  json: z.object({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema }),
  response: RequisitionListDataRequisitionListInterfaceSchema,
})

export const getV1ReturnsHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: RmaDataRmaSearchResultInterfaceSchema,
})

export const postV1ReturnsHandler = defineHandler({
  json: z.object({ rmaDataObject: RmaDataRmaInterfaceSchema }),
  response: RmaDataRmaInterfaceSchema,
})

export const getV1ReturnsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RmaDataRmaInterfaceSchema,
})

export const putV1ReturnsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ rmaDataObject: RmaDataRmaInterfaceSchema }),
  response: RmaDataRmaInterfaceSchema,
})

export const deleteV1ReturnsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ rmaDataObject: RmaDataRmaInterfaceSchema }),
  response: z.boolean(),
})

export const getV1ReturnsIdCommentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RmaDataCommentSearchResultInterfaceSchema,
})

export const postV1ReturnsIdCommentsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ data: RmaDataCommentInterfaceSchema }),
  response: z.boolean(),
})

export const getV1ReturnsIdLabelsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.string(),
})

export const getV1ReturnsIdTrackingNumbersHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RmaDataTrackSearchResultInterfaceSchema,
})

export const postV1ReturnsIdTrackingNumbersHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ track: RmaDataTrackInterfaceSchema }),
  response: z.boolean(),
})

export const deleteV1ReturnsIdTrackingNumbersTrackIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    trackId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1ReturnsAttributeMetadataHandler = defineHandler({
  response: z.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1ReturnsAttributeMetadataCustomHandler = defineHandler({
  query: z.object({ dataObjectClassName: z.string().exactOptional() }),
  response: z.array(FrameworkMetadataObjectInterfaceSchema),
})

export const getV1ReturnsAttributeMetadataFormFormCodeHandler = defineHandler({
  param: z.object({ formCode: z.string() }),
  response: z.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1ReturnsAttributeMetadataAttributeCodeHandler = defineHandler({
  param: z.object({ attributeCode: z.string() }),
  response: CustomerDataAttributeMetadataInterfaceSchema,
})

export const postV1RewardMineUseRewardHandler = defineHandler({ response: z.boolean() })

export const postV1SalesRulesHandler = defineHandler({
  json: z.object({ rule: SalesRuleDataRuleInterfaceSchema }),
  response: SalesRuleDataRuleInterfaceSchema,
})

export const getV1SalesRulesSearchHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SalesRuleDataRuleSearchResultInterfaceSchema,
})

export const getV1SalesRulesRuleIdHandler = defineHandler({
  param: z.object({
    ruleId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SalesRuleDataRuleInterfaceSchema,
})

export const putV1SalesRulesRuleIdHandler = defineHandler({
  param: z.object({ ruleId: z.string() }),
  json: z.object({ rule: SalesRuleDataRuleInterfaceSchema }),
  response: SalesRuleDataRuleInterfaceSchema,
})

export const deleteV1SalesRulesRuleIdHandler = defineHandler({
  param: z.object({
    ruleId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const getV1SearchHandler = defineHandler({
  query: z.object({
    'searchCriteria[requestName]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: FrameworkSearchSearchResultInterfaceSchema,
})

export const postV1SharedCatalogHandler = defineHandler({
  json: z.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
  response: z.int(),
})

export const getV1SharedCatalogIndexHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SharedCatalogDataSearchResultsInterfaceSchema,
})

export const putV1SharedCatalogIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
  response: z.int(),
})

export const postV1SharedCatalogIdAssignCategoriesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ categories: z.array(CatalogDataCategoryInterfaceSchema) }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const postV1SharedCatalogIdAssignProductsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ products: z.array(CatalogDataProductInterfaceSchema) }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const getV1SharedCatalogIdCategoriesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(z.int()),
})

export const getV1SharedCatalogIdProductsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(z.string()),
})

export const postV1SharedCatalogIdUnassignCategoriesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ categories: z.array(CatalogDataCategoryInterfaceSchema) }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const postV1SharedCatalogIdUnassignProductsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ products: z.array(CatalogDataProductInterfaceSchema) }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const getV1SharedCatalogSharedCatalogIdHandler = defineHandler({
  param: z.object({
    sharedCatalogId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SharedCatalogDataSharedCatalogInterfaceSchema,
})

export const deleteV1SharedCatalogSharedCatalogIdHandler = defineHandler({
  param: z.object({
    sharedCatalogId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean().meta({ description: 'true on success' }),
})

export const postV1SharedCatalogSharedCatalogIdAssignCompaniesHandler = defineHandler({
  param: z.object({
    sharedCatalogId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ companies: z.array(CompanyDataCompanyInterfaceSchema) }),
  response: z.boolean(),
})

export const getV1SharedCatalogSharedCatalogIdCompaniesHandler = defineHandler({
  param: z.object({
    sharedCatalogId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.string(),
})

export const postV1SharedCatalogSharedCatalogIdUnassignCompaniesHandler = defineHandler({
  param: z.object({
    sharedCatalogId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ companies: z.array(CompanyDataCompanyInterfaceSchema) }),
  response: z.boolean(),
})

export const postV1ShipmentIndexHandler = defineHandler({
  json: z.object({ entity: SalesDataShipmentInterfaceSchema }),
  response: SalesDataShipmentInterfaceSchema,
})

export const postV1ShipmentTrackHandler = defineHandler({
  json: z.object({ entity: SalesDataShipmentTrackInterfaceSchema }),
  response: SalesDataShipmentTrackInterfaceSchema,
})

export const deleteV1ShipmentTrackIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1ShipmentIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SalesDataShipmentInterfaceSchema,
})

export const getV1ShipmentIdCommentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SalesDataShipmentCommentSearchResultInterfaceSchema,
})

export const postV1ShipmentIdCommentsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ entity: SalesDataShipmentCommentInterfaceSchema }),
  response: SalesDataShipmentCommentInterfaceSchema,
})

export const postV1ShipmentIdEmailsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1ShipmentIdLabelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.string().meta({ description: 'Shipment label.' }),
})

export const getV1ShipmentsHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SalesDataShipmentSearchResultInterfaceSchema,
})

export const getV1StockItemsLowStockIndexHandler = defineHandler({
  query: z.object({
    scopeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    qty: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    currentPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CatalogInventoryDataStockItemCollectionInterfaceSchema,
})

export const getV1StockItemsProductSkuHandler = defineHandler({
  param: z.object({ productSku: z.string() }),
  query: z.object({
    scopeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CatalogInventoryDataStockItemInterfaceSchema,
})

export const getV1StockStatusesProductSkuHandler = defineHandler({
  param: z.object({ productSku: z.string() }),
  query: z.object({
    scopeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CatalogInventoryDataStockStatusInterfaceSchema,
})

export const getV1StoreStoreConfigsHandler = defineHandler({
  query: z.object({
    storeCodes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(StoreDataStoreConfigInterfaceSchema),
})

export const getV1StoreStoreGroupsHandler = defineHandler({
  response: z.array(StoreDataGroupInterfaceSchema),
})

export const getV1StoreStoreViewsHandler = defineHandler({
  response: z.array(StoreDataStoreInterfaceSchema),
})

export const getV1StoreWebsitesHandler = defineHandler({
  response: z.array(StoreDataWebsiteInterfaceSchema),
})

export const postV1TaxClassesHandler = defineHandler({
  json: z.object({ taxClass: TaxDataTaxClassInterfaceSchema }),
  response: z.string().meta({ description: 'id for the newly created Tax class' }),
})

export const getV1TaxClassesSearchHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: TaxDataTaxClassSearchResultsInterfaceSchema,
})

export const putV1TaxClassesClassIdHandler = defineHandler({
  param: z.object({ classId: z.string() }),
  json: z.object({ taxClass: TaxDataTaxClassInterfaceSchema }),
  response: z.string().meta({ description: 'id for the newly created Tax class' }),
})

export const getV1TaxClassesTaxClassIdHandler = defineHandler({
  param: z.object({
    taxClassId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TaxDataTaxClassInterfaceSchema,
})

export const deleteV1TaxClassesTaxClassIdHandler = defineHandler({
  param: z.object({
    taxClassId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean().meta({ description: 'True if the tax class was deleted, false otherwise' }),
})

export const putV1TaxRatesHandler = defineHandler({
  json: z.object({ taxRate: TaxDataTaxRateInterfaceSchema }),
  response: TaxDataTaxRateInterfaceSchema,
})

export const postV1TaxRatesHandler = defineHandler({
  json: z.object({ taxRate: TaxDataTaxRateInterfaceSchema }),
  response: TaxDataTaxRateInterfaceSchema,
})

export const getV1TaxRatesSearchHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: TaxDataTaxRateSearchResultsInterfaceSchema,
})

export const getV1TaxRatesRateIdHandler = defineHandler({
  param: z.object({
    rateId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TaxDataTaxRateInterfaceSchema,
})

export const deleteV1TaxRatesRateIdHandler = defineHandler({
  param: z.object({
    rateId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const putV1TaxRulesHandler = defineHandler({
  json: z.object({ rule: TaxDataTaxRuleInterfaceSchema }),
  response: TaxDataTaxRuleInterfaceSchema,
})

export const postV1TaxRulesHandler = defineHandler({
  json: z.object({ rule: TaxDataTaxRuleInterfaceSchema }),
  response: TaxDataTaxRuleInterfaceSchema,
})

export const getV1TaxRulesSearchHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: TaxDataTaxRuleSearchResultsInterfaceSchema,
})

export const getV1TaxRulesRuleIdHandler = defineHandler({
  param: z.object({
    ruleId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TaxDataTaxRuleInterfaceSchema,
})

export const deleteV1TaxRulesRuleIdHandler = defineHandler({
  param: z.object({
    ruleId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const getV1TeamIndexHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CompanyDataTeamSearchResultsInterfaceSchema,
})

export const postV1TeamCompanyIdHandler = defineHandler({
  param: z.object({
    companyId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ team: CompanyDataTeamInterfaceSchema }),
})

export const getV1TeamTeamIdHandler = defineHandler({
  param: z.object({
    teamId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CompanyDataTeamInterfaceSchema,
})

export const putV1TeamTeamIdHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  json: z.object({ team: CompanyDataTeamInterfaceSchema }),
  response: z.boolean(),
})

export const deleteV1TeamTeamIdHandler = defineHandler({
  param: z.object({
    teamId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const putV1TemandoRmaRmaIdShipmentsHandler = defineHandler({
  param: z.object({
    rmaId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ returnShipmentIds: z.array(z.string()) }),
  response: z.int().meta({ description: 'Number of successfully assigned shipment IDs.' }),
})

export const getV1TransactionsHandler = defineHandler({
  query: z.object({
    'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
    'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
    'searchCriteria[pageSize]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'searchCriteria[currentPage]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SalesDataTransactionSearchResultInterfaceSchema,
})

export const getV1TransactionsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SalesDataTransactionInterfaceSchema,
})

export const postV1WorldpayGuestCartsCartIdPaymentInformationHandler = defineHandler({
  param: z.object({ cartId: z.string() }),
  json: z.object({
    billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
    email: z.string(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  response: z.int().meta({ description: 'Order ID.' }),
})
