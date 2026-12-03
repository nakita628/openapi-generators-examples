import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AnalyticsDataLinkInterfaceSchema = v.pipe(
  v.object({ initialization_vector: v.string(), url: v.string() }),
  v.description(
    'Interface LinkInterface Represents link with collected data and initialized vector for decryption.',
  ),
)

export type AnalyticsDataLinkInterface = v.InferOutput<typeof AnalyticsDataLinkInterfaceSchema>

export const AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\BulkSummaryInterface',
  ),
)

export type AsynchronousOperationsDataBulkSummaryExtensionInterface = v.InferOutput<
  typeof AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema
>

export const AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema = v.pipe(
  v.object({
    error_code: v.pipe(v.pipe(v.number(), v.integer()), v.description('Error code')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id')),
    result_message: v.pipe(v.string(), v.description('Result message')),
    status: v.pipe(v.pipe(v.number(), v.integer()), v.description('Operation status')),
  }),
  v.description(
    "Getter Class OperationsStatusInterface Instead of OperationInterface this class don't provide all operation data and not responsive to set any data, just to get operation data without serialized_data and result_serialized_data",
  ),
)

export type AsynchronousOperationsDataSummaryOperationStatusInterface = v.InferOutput<
  typeof AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema
>

export const AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema = v.pipe(
  v.object({
    bulk_id: v.pipe(v.string(), v.description('Bulk uuid')),
    description: v.pipe(v.string(), v.description('Bulk description')),
    extension_attributes: v.optional(AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema),
    operation_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of operations scheduled in scope of this bulk'),
    ),
    operations_list: v.pipe(
      v.array(AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema),
      v.description('List of operation with statuses (short data).'),
    ),
    start_time: v.pipe(v.string(), v.description('Bulk scheduled time')),
    user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User id')),
  }),
  v.description(
    'Interface BulkStatusInterface Bulk summary data with list of operations items summary data.',
  ),
)

export type AsynchronousOperationsDataBulkOperationsStatusInterface = v.InferOutput<
  typeof AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema
>

export const AsynchronousOperationsDataOperationExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\OperationInterface',
  ),
)

export type AsynchronousOperationsDataOperationExtensionInterface = v.InferOutput<
  typeof AsynchronousOperationsDataOperationExtensionInterfaceSchema
>

export const AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema = v.pipe(
  v.object({
    bulk_uuid: v.pipe(v.string(), v.description('Bulk uuid')),
    error_code: v.pipe(v.pipe(v.number(), v.integer()), v.description('Error code')),
    extension_attributes: v.optional(AsynchronousOperationsDataOperationExtensionInterfaceSchema),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id')),
    result_message: v.pipe(v.string(), v.description('Result message')),
    result_serialized_data: v.pipe(v.string(), v.description('Serialized Data')),
    serialized_data: v.pipe(v.string(), v.description('Data')),
    status: v.pipe(v.pipe(v.number(), v.integer()), v.description('Operation status')),
    topic_name: v.pipe(v.string(), v.description('Queue Topic')),
  }),
  v.description(''),
)

export type AsynchronousOperationsDataDetailedOperationStatusInterface = v.InferOutput<
  typeof AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema
>

export const AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema = v.pipe(
  v.object({
    bulk_id: v.pipe(v.string(), v.description('Bulk uuid')),
    description: v.pipe(v.string(), v.description('Bulk description')),
    extension_attributes: v.optional(AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema),
    operation_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of operations scheduled in scope of this bulk'),
    ),
    operations_list: v.pipe(
      v.array(AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema),
      v.description('Operations list.'),
    ),
    start_time: v.pipe(v.string(), v.description('Bulk scheduled time')),
    user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User id')),
  }),
  v.description(
    'Interface BulkStatusInterface Bulk summary data with list of operations items full data.',
  ),
)

export type AsynchronousOperationsDataDetailedBulkOperationsStatusInterface = v.InferOutput<
  typeof AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema
>

export const BundleDataBundleOptionExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\BundleOptionInterface',
  ),
)

export type BundleDataBundleOptionExtensionInterface = v.InferOutput<
  typeof BundleDataBundleOptionExtensionInterfaceSchema
>

export const BundleDataBundleOptionInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(BundleDataBundleOptionExtensionInterfaceSchema),
    option_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Bundle option id.')),
    option_qty: v.pipe(v.pipe(v.number(), v.integer()), v.description('Bundle option quantity.')),
    option_selections: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('Bundle option selection ids.'),
    ),
  }),
  v.description('Interface BundleOptionInterface'),
)

export type BundleDataBundleOptionInterface = v.InferOutput<
  typeof BundleDataBundleOptionInterfaceSchema
>

export const BundleDataLinkExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\LinkInterface'),
)

export type BundleDataLinkExtensionInterface = v.InferOutput<
  typeof BundleDataLinkExtensionInterfaceSchema
>

export const BundleDataLinkInterfaceSchema = v.pipe(
  v.object({
    can_change_quantity: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Whether quantity could be changed')),
    ),
    extension_attributes: v.optional(BundleDataLinkExtensionInterfaceSchema),
    id: v.optional(v.pipe(v.string(), v.description('The identifier'))),
    is_default: v.pipe(v.boolean(), v.description('Is default')),
    option_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Option id'))),
    position: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Position'))),
    price: v.pipe(v.number(), v.description('Price')),
    price_type: v.pipe(v.pipe(v.number(), v.integer()), v.description('Price type')),
    qty: v.optional(v.pipe(v.number(), v.description('Qty'))),
    sku: v.optional(v.pipe(v.string(), v.description('Linked product sku'))),
  }),
  v.description('Interface LinkInterface'),
)

export type BundleDataLinkInterface = v.InferOutput<typeof BundleDataLinkInterfaceSchema>

export const BundleDataOptionExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionInterface'),
)

export type BundleDataOptionExtensionInterface = v.InferOutput<
  typeof BundleDataOptionExtensionInterfaceSchema
>

export const BundleDataOptionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      extension_attributes: BundleDataOptionExtensionInterfaceSchema,
      option_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Option id')),
      position: v.pipe(v.pipe(v.number(), v.integer()), v.description('Option position')),
      product_links: v.pipe(v.array(BundleDataLinkInterfaceSchema), v.description('Product links')),
      required: v.pipe(v.boolean(), v.description('Is required option')),
      sku: v.pipe(v.string(), v.description('Product sku')),
      title: v.pipe(v.string(), v.description('Option title')),
      type: v.pipe(v.string(), v.description('Input type')),
    }),
  ),
  v.description('Interface OptionInterface'),
)

export type BundleDataOptionInterface = v.InferOutput<typeof BundleDataOptionInterfaceSchema>

export const BundleDataOptionTypeExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionTypeInterface',
  ),
)

export type BundleDataOptionTypeExtensionInterface = v.InferOutput<
  typeof BundleDataOptionTypeExtensionInterfaceSchema
>

export const BundleDataOptionTypeInterfaceSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('Type code')),
    extension_attributes: v.optional(BundleDataOptionTypeExtensionInterfaceSchema),
    label: v.pipe(v.string(), v.description('Type label')),
  }),
  v.description('Interface OptionTypeInterface'),
)

export type BundleDataOptionTypeInterface = v.InferOutput<
  typeof BundleDataOptionTypeInterfaceSchema
>

export const CatalogDataBasePriceExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\BasePriceInterface',
  ),
)

export type CatalogDataBasePriceExtensionInterface = v.InferOutput<
  typeof CatalogDataBasePriceExtensionInterfaceSchema
>

export const CatalogDataBasePriceInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(CatalogDataBasePriceExtensionInterfaceSchema),
    price: v.pipe(v.number(), v.description('Price.')),
    sku: v.pipe(v.string(), v.description('SKU.')),
    store_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Store id.')),
  }),
  v.description('Price interface.'),
)

export type CatalogDataBasePriceInterface = v.InferOutput<
  typeof CatalogDataBasePriceInterfaceSchema
>

export const FrameworkAttributeInterfaceSchema = v.pipe(
  v.object({
    attribute_code: v.pipe(v.string(), v.description('Attribute code')),
    value: v.pipe(v.string(), v.description('Attribute value')),
  }),
  v.description('Interface for custom attribute value.'),
)

export type FrameworkAttributeInterface = v.InferOutput<typeof FrameworkAttributeInterfaceSchema>

export const CatalogDataEavAttributeExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\EavAttributeInterface',
  ),
)

export type CatalogDataEavAttributeExtensionInterface = v.InferOutput<
  typeof CatalogDataEavAttributeExtensionInterfaceSchema
>

export const EavDataAttributeFrontendLabelInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(v.string(), v.description('Option label')),
      store_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Store id')),
    }),
  ),
  v.description('Interface AttributeFrontendLabelInterface'),
)

export type EavDataAttributeFrontendLabelInterface = v.InferOutput<
  typeof EavDataAttributeFrontendLabelInterfaceSchema
>

export const EavDataAttributeOptionLabelInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(v.string(), v.description('Option label')),
      store_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Store id')),
    }),
  ),
  v.description('Interface AttributeOptionLabelInterface'),
)

export type EavDataAttributeOptionLabelInterface = v.InferOutput<
  typeof EavDataAttributeOptionLabelInterfaceSchema
>

export const EavDataAttributeOptionInterfaceSchema = v.pipe(
  v.object({
    is_default: v.optional(v.pipe(v.boolean(), v.description('Default'))),
    label: v.pipe(v.string(), v.description('Option label')),
    sort_order: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Option order'))),
    store_labels: v.optional(
      v.pipe(
        v.array(EavDataAttributeOptionLabelInterfaceSchema),
        v.description('Option label for store scopes'),
      ),
    ),
    value: v.pipe(v.string(), v.description('Option value')),
  }),
  v.description('Created from:'),
)

export type EavDataAttributeOptionInterface = v.InferOutput<
  typeof EavDataAttributeOptionInterfaceSchema
>

export const EavDataAttributeValidationRuleInterfaceSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Object key')),
    value: v.pipe(v.string(), v.description('Object value')),
  }),
  v.description('Interface AttributeValidationRuleInterface'),
)

export type EavDataAttributeValidationRuleInterface = v.InferOutput<
  typeof EavDataAttributeValidationRuleInterfaceSchema
>

export const CatalogDataCategoryAttributeInterfaceSchema = v.pipe(
  v.object({
    apply_to: v.optional(
      v.pipe(v.array(v.string()), v.description('Apply to value for the element')),
    ),
    attribute_code: v.pipe(v.string(), v.description('Code of the attribute.')),
    attribute_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Id of the attribute.')),
    ),
    backend_model: v.optional(v.pipe(v.string(), v.description('Backend model'))),
    backend_type: v.optional(v.pipe(v.string(), v.description('Backend type.'))),
    custom_attributes: v.optional(
      v.pipe(
        v.array(FrameworkAttributeInterfaceSchema),
        v.description('Custom attributes values.'),
      ),
    ),
    default_frontend_label: v.optional(
      v.pipe(v.string(), v.description('Frontend label for default store')),
    ),
    default_value: v.optional(v.pipe(v.string(), v.description('Default value for the element.'))),
    entity_type_id: v.pipe(v.string(), v.description('Entity type id')),
    extension_attributes: v.optional(CatalogDataEavAttributeExtensionInterfaceSchema),
    frontend_class: v.optional(v.pipe(v.string(), v.description('Frontend class of attribute'))),
    frontend_input: v.pipe(v.string(), v.description('HTML for input element.')),
    frontend_labels: v.pipe(
      v.array(EavDataAttributeFrontendLabelInterfaceSchema),
      v.description('Frontend label for each store'),
    ),
    is_comparable: v.optional(
      v.pipe(v.string(), v.description('The attribute can be compared on the frontend')),
    ),
    is_filterable: v.optional(v.pipe(v.boolean(), v.description('It used in layered navigation'))),
    is_filterable_in_grid: v.optional(
      v.pipe(v.boolean(), v.description('It is filterable in catalog product grid')),
    ),
    is_filterable_in_search: v.optional(
      v.pipe(v.boolean(), v.description('It is used in search results layered navigation')),
    ),
    is_html_allowed_on_front: v.optional(
      v.pipe(v.boolean(), v.description('The HTML tags are allowed on the frontend')),
    ),
    is_required: v.pipe(v.boolean(), v.description('Attribute is required.')),
    is_searchable: v.optional(
      v.pipe(v.string(), v.description('The attribute can be used in Quick Search')),
    ),
    is_unique: v.optional(v.pipe(v.string(), v.description('This is a unique attribute'))),
    is_used_for_promo_rules: v.optional(
      v.pipe(v.string(), v.description('The attribute can be used for promo rules')),
    ),
    is_used_in_grid: v.optional(
      v.pipe(v.boolean(), v.description('It is used in catalog product grid')),
    ),
    is_user_defined: v.optional(
      v.pipe(v.boolean(), v.description('Current attribute has been defined by a user.')),
    ),
    is_visible: v.optional(v.pipe(v.boolean(), v.description('Attribute is visible on frontend.'))),
    is_visible_in_advanced_search: v.optional(
      v.pipe(v.string(), v.description('The attribute can be used in Advanced Search')),
    ),
    is_visible_in_grid: v.optional(
      v.pipe(v.boolean(), v.description('It is visible in catalog product grid')),
    ),
    is_visible_on_front: v.optional(
      v.pipe(v.string(), v.description('The attribute is visible on the frontend')),
    ),
    is_wysiwyg_enabled: v.optional(v.pipe(v.boolean(), v.description('WYSIWYG flag'))),
    note: v.optional(v.pipe(v.string(), v.description('The note attribute for the element.'))),
    options: v.optional(
      v.pipe(
        v.array(EavDataAttributeOptionInterfaceSchema),
        v.description('Options of the attribute (key => value pairs for select)'),
      ),
    ),
    position: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Position'))),
    scope: v.optional(v.pipe(v.string(), v.description('Attribute scope'))),
    source_model: v.optional(v.pipe(v.string(), v.description('Source model'))),
    used_for_sort_by: v.optional(
      v.pipe(v.boolean(), v.description('It is used for sorting in product listing')),
    ),
    used_in_product_listing: v.optional(
      v.pipe(v.string(), v.description('The attribute can be used in product listing')),
    ),
    validation_rules: v.optional(
      v.pipe(
        v.array(EavDataAttributeValidationRuleInterfaceSchema),
        v.description('Validation rules.'),
      ),
    ),
  }),
  v.description(''),
)

export type CatalogDataCategoryAttributeInterface = v.InferOutput<
  typeof CatalogDataCategoryAttributeInterfaceSchema
>

export const FrameworkFilterSchema = v.pipe(
  v.object({
    condition_type: v.optional(v.pipe(v.string(), v.description('Condition type'))),
    field: v.pipe(v.string(), v.description('Field')),
    value: v.pipe(v.string(), v.description('Value')),
  }),
  v.description('Filter which can be used by any methods from service layer.'),
)

export type FrameworkFilter = v.InferOutput<typeof FrameworkFilterSchema>

export const FrameworkSearchFilterGroupSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.pipe(
        v.array(FrameworkFilterSchema),
        v.description('A list of filters in this group'),
      ),
    }),
  ),
  v.description('Groups two or more filters together using a logical OR'),
)

export type FrameworkSearchFilterGroup = v.InferOutput<typeof FrameworkSearchFilterGroupSchema>

export const FrameworkSortOrderSchema = v.pipe(
  v.object({
    direction: v.pipe(v.string(), v.description('Sorting direction.')),
    field: v.pipe(v.string(), v.description('Sorting field.')),
  }),
  v.description('Data object for sort order.'),
)

export type FrameworkSortOrder = v.InferOutput<typeof FrameworkSortOrderSchema>

export const FrameworkSearchCriteriaInterfaceSchema = v.pipe(
  v.object({
    current_page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page.')),
    ),
    filter_groups: v.pipe(
      v.array(FrameworkSearchFilterGroupSchema),
      v.description('A list of filter groups.'),
    ),
    page_size: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Page size.'))),
    sort_orders: v.optional(
      v.pipe(v.array(FrameworkSortOrderSchema), v.description('Sort order.')),
    ),
  }),
  v.description('Search criteria interface.'),
)

export type FrameworkSearchCriteriaInterface = v.InferOutput<
  typeof FrameworkSearchCriteriaInterfaceSchema
>

export const CatalogDataCategoryAttributeSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(CatalogDataCategoryAttributeInterfaceSchema),
      v.description('Attributes list.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(''),
)

export type CatalogDataCategoryAttributeSearchResultsInterface = v.InferOutput<
  typeof CatalogDataCategoryAttributeSearchResultsInterfaceSchema
>

export const CatalogDataCategoryExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryInterface',
  ),
)

export type CatalogDataCategoryExtensionInterface = v.InferOutput<
  typeof CatalogDataCategoryExtensionInterfaceSchema
>

export const CatalogDataCategoryInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      available_sort_by: v.array(v.string()),
      children: v.string(),
      created_at: v.string(),
      custom_attributes: v.pipe(
        v.array(FrameworkAttributeInterfaceSchema),
        v.description('Custom attributes values.'),
      ),
      extension_attributes: CatalogDataCategoryExtensionInterfaceSchema,
      id: v.pipe(v.number(), v.integer()),
      include_in_menu: v.boolean(),
      is_active: v.pipe(v.boolean(), v.description('Whether category is active')),
      level: v.pipe(v.pipe(v.number(), v.integer()), v.description('Category level')),
      name: v.pipe(v.string(), v.description('Category name')),
      parent_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Parent category ID')),
      path: v.string(),
      position: v.pipe(v.pipe(v.number(), v.integer()), v.description('Category position')),
      updated_at: v.string(),
    }),
  ),
  v.description(''),
)

export type CatalogDataCategoryInterface = v.InferOutput<typeof CatalogDataCategoryInterfaceSchema>

export const CatalogDataCategoryLinkExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryLinkInterface',
  ),
)

export type CatalogDataCategoryLinkExtensionInterface = v.InferOutput<
  typeof CatalogDataCategoryLinkExtensionInterfaceSchema
>

export const CatalogDataCategoryLinkInterfaceSchema = v.pipe(
  v.object({
    category_id: v.pipe(v.string(), v.description('Category id')),
    extension_attributes: v.optional(CatalogDataCategoryLinkExtensionInterfaceSchema),
    position: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.description(''),
)

export type CatalogDataCategoryLinkInterface = v.InferOutput<
  typeof CatalogDataCategoryLinkInterfaceSchema
>

export const CatalogDataCategoryProductLinkExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryProductLinkInterface',
  ),
)

export type CatalogDataCategoryProductLinkExtensionInterface = v.InferOutput<
  typeof CatalogDataCategoryProductLinkExtensionInterfaceSchema
>

export const CatalogDataCategoryProductLinkInterfaceSchema = v.pipe(
  v.object({
    category_id: v.pipe(v.string(), v.description('Category id')),
    extension_attributes: v.optional(CatalogDataCategoryProductLinkExtensionInterfaceSchema),
    position: v.optional(v.pipe(v.number(), v.integer())),
    sku: v.optional(v.string()),
  }),
  v.description(''),
)

export type CatalogDataCategoryProductLinkInterface = v.InferOutput<
  typeof CatalogDataCategoryProductLinkInterfaceSchema
>

export const CatalogDataCategorySearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(CatalogDataCategoryInterfaceSchema), v.description('Categories')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(''),
)

export type CatalogDataCategorySearchResultsInterface = v.InferOutput<
  typeof CatalogDataCategorySearchResultsInterfaceSchema
>

type CatalogDataCategoryTreeInterfaceType = {
  children_data: CatalogDataCategoryTreeInterfaceType[]
  id?: number | undefined
  is_active: boolean
  level: number
  name: string
  parent_id: number
  position: number
  product_count: number
}

export const CatalogDataCategoryTreeInterfaceSchema: v.GenericSchema<CatalogDataCategoryTreeInterfaceType> =
  v.pipe(
    v.object({
      children_data: v.array(v.lazy(() => CatalogDataCategoryTreeInterfaceSchema)),
      id: v.optional(v.pipe(v.number(), v.integer())),
      is_active: v.pipe(v.boolean(), v.description('Whether category is active')),
      level: v.pipe(v.pipe(v.number(), v.integer()), v.description('Category level')),
      name: v.pipe(v.string(), v.description('Category name')),
      parent_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Parent category ID')),
      position: v.pipe(v.pipe(v.number(), v.integer()), v.description('Category position')),
      product_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Product count')),
    }),
    v.description(''),
  )

export type CatalogDataCategoryTreeInterface = v.InferOutput<
  typeof CatalogDataCategoryTreeInterfaceSchema
>

export const CatalogDataCostExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CostInterface'),
)

export type CatalogDataCostExtensionInterface = v.InferOutput<
  typeof CatalogDataCostExtensionInterfaceSchema
>

export const CatalogDataCostInterfaceSchema = v.pipe(
  v.object({
    cost: v.pipe(v.number(), v.description('Cost value.')),
    extension_attributes: v.optional(CatalogDataCostExtensionInterfaceSchema),
    sku: v.pipe(v.string(), v.description('SKU.')),
    store_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Store id.')),
  }),
  v.description('Cost interface.'),
)

export type CatalogDataCostInterface = v.InferOutput<typeof CatalogDataCostInterfaceSchema>

export const FrameworkDataImageContentInterfaceSchema = v.pipe(
  v.object({
    base64_encoded_data: v.pipe(v.string(), v.description('Media data (base64 encoded content)')),
    name: v.pipe(v.string(), v.description('Image name')),
    type: v.pipe(v.string(), v.description('MIME type')),
  }),
  v.description('Image Content data interface'),
)

export type FrameworkDataImageContentInterface = v.InferOutput<
  typeof FrameworkDataImageContentInterfaceSchema
>

export const CatalogDataCustomOptionExtensionInterfaceSchema = v.pipe(
  v.partial(v.object({ file_info: FrameworkDataImageContentInterfaceSchema })),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CustomOptionInterface',
  ),
)

export type CatalogDataCustomOptionExtensionInterface = v.InferOutput<
  typeof CatalogDataCustomOptionExtensionInterfaceSchema
>

export const CatalogDataCustomOptionInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(CatalogDataCustomOptionExtensionInterfaceSchema),
    option_id: v.pipe(v.string(), v.description('Option id')),
    option_value: v.pipe(v.string(), v.description('Option value')),
  }),
  v.description('Interface CustomOptionInterface'),
)

export type CatalogDataCustomOptionInterface = v.InferOutput<
  typeof CatalogDataCustomOptionInterfaceSchema
>

export const CatalogDataPriceUpdateResultExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface',
  ),
)

export type CatalogDataPriceUpdateResultExtensionInterface = v.InferOutput<
  typeof CatalogDataPriceUpdateResultExtensionInterfaceSchema
>

export const CatalogDataPriceUpdateResultInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(CatalogDataPriceUpdateResultExtensionInterfaceSchema),
    message: v.pipe(
      v.string(),
      v.description(
        'Error message, that contains description of error occurred during price update.',
      ),
    ),
    parameters: v.pipe(
      v.array(v.string()),
      v.description('Parameters, that could be displayed in error message placeholders.'),
    ),
  }),
  v.description('Interface returned in case of incorrect price passed to efficient price API.'),
)

export type CatalogDataPriceUpdateResultInterface = v.InferOutput<
  typeof CatalogDataPriceUpdateResultInterfaceSchema
>

export const CatalogDataProductAttributeInterfaceSchema = v.pipe(
  v.object({
    apply_to: v.optional(
      v.pipe(v.array(v.string()), v.description('Apply to value for the element')),
    ),
    attribute_code: v.pipe(v.string(), v.description('Code of the attribute.')),
    attribute_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Id of the attribute.')),
    ),
    backend_model: v.optional(v.pipe(v.string(), v.description('Backend model'))),
    backend_type: v.optional(v.pipe(v.string(), v.description('Backend type.'))),
    custom_attributes: v.optional(
      v.pipe(
        v.array(FrameworkAttributeInterfaceSchema),
        v.description('Custom attributes values.'),
      ),
    ),
    default_frontend_label: v.optional(
      v.pipe(v.string(), v.description('Frontend label for default store')),
    ),
    default_value: v.optional(v.pipe(v.string(), v.description('Default value for the element.'))),
    entity_type_id: v.pipe(v.string(), v.description('Entity type id')),
    extension_attributes: v.optional(CatalogDataEavAttributeExtensionInterfaceSchema),
    frontend_class: v.optional(v.pipe(v.string(), v.description('Frontend class of attribute'))),
    frontend_input: v.pipe(v.string(), v.description('HTML for input element.')),
    frontend_labels: v.pipe(
      v.array(EavDataAttributeFrontendLabelInterfaceSchema),
      v.description('Frontend label for each store'),
    ),
    is_comparable: v.optional(
      v.pipe(v.string(), v.description('The attribute can be compared on the frontend')),
    ),
    is_filterable: v.optional(v.pipe(v.boolean(), v.description('It used in layered navigation'))),
    is_filterable_in_grid: v.optional(
      v.pipe(v.boolean(), v.description('It is filterable in catalog product grid')),
    ),
    is_filterable_in_search: v.optional(
      v.pipe(v.boolean(), v.description('It is used in search results layered navigation')),
    ),
    is_html_allowed_on_front: v.optional(
      v.pipe(v.boolean(), v.description('The HTML tags are allowed on the frontend')),
    ),
    is_required: v.pipe(v.boolean(), v.description('Attribute is required.')),
    is_searchable: v.optional(
      v.pipe(v.string(), v.description('The attribute can be used in Quick Search')),
    ),
    is_unique: v.optional(v.pipe(v.string(), v.description('This is a unique attribute'))),
    is_used_for_promo_rules: v.optional(
      v.pipe(v.string(), v.description('The attribute can be used for promo rules')),
    ),
    is_used_in_grid: v.optional(
      v.pipe(v.boolean(), v.description('It is used in catalog product grid')),
    ),
    is_user_defined: v.optional(
      v.pipe(v.boolean(), v.description('Current attribute has been defined by a user.')),
    ),
    is_visible: v.optional(v.pipe(v.boolean(), v.description('Attribute is visible on frontend.'))),
    is_visible_in_advanced_search: v.optional(
      v.pipe(v.string(), v.description('The attribute can be used in Advanced Search')),
    ),
    is_visible_in_grid: v.optional(
      v.pipe(v.boolean(), v.description('It is visible in catalog product grid')),
    ),
    is_visible_on_front: v.optional(
      v.pipe(v.string(), v.description('The attribute is visible on the frontend')),
    ),
    is_wysiwyg_enabled: v.optional(v.pipe(v.boolean(), v.description('WYSIWYG flag'))),
    note: v.optional(v.pipe(v.string(), v.description('The note attribute for the element.'))),
    options: v.optional(
      v.pipe(
        v.array(EavDataAttributeOptionInterfaceSchema),
        v.description('Options of the attribute (key => value pairs for select)'),
      ),
    ),
    position: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Position'))),
    scope: v.optional(v.pipe(v.string(), v.description('Attribute scope'))),
    source_model: v.optional(v.pipe(v.string(), v.description('Source model'))),
    used_for_sort_by: v.optional(
      v.pipe(v.boolean(), v.description('It is used for sorting in product listing')),
    ),
    used_in_product_listing: v.optional(
      v.pipe(v.string(), v.description('The attribute can be used in product listing')),
    ),
    validation_rules: v.optional(
      v.pipe(
        v.array(EavDataAttributeValidationRuleInterfaceSchema),
        v.description('Validation rules.'),
      ),
    ),
  }),
  v.description(''),
)

export type CatalogDataProductAttributeInterface = v.InferOutput<
  typeof CatalogDataProductAttributeInterfaceSchema
>

export const FrameworkDataVideoContentInterfaceSchema = v.pipe(
  v.object({
    media_type: v.pipe(v.string(), v.description('MIME type')),
    video_description: v.pipe(v.string(), v.description('Video Description')),
    video_metadata: v.pipe(v.string(), v.description('Metadata')),
    video_provider: v.pipe(v.string(), v.description('Provider')),
    video_title: v.pipe(v.string(), v.description('Title')),
    video_url: v.pipe(v.string(), v.description('Video URL')),
  }),
  v.description('Video Content data interface'),
)

export type FrameworkDataVideoContentInterface = v.InferOutput<
  typeof FrameworkDataVideoContentInterfaceSchema
>

export const CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema = v.pipe(
  v.partial(v.object({ video_content: FrameworkDataVideoContentInterfaceSchema })),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeMediaGalleryEntryInterface',
  ),
)

export type CatalogDataProductAttributeMediaGalleryEntryExtensionInterface = v.InferOutput<
  typeof CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema
>

export const CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema = v.pipe(
  v.object({
    content: v.optional(FrameworkDataImageContentInterfaceSchema),
    disabled: v.pipe(v.boolean(), v.description('If gallery entry is hidden from product page')),
    extension_attributes: v.optional(
      CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema,
    ),
    file: v.optional(v.pipe(v.string(), v.description('File path'))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Gallery entry ID'))),
    label: v.pipe(v.string(), v.description('Gallery entry alternative text')),
    media_type: v.pipe(v.string(), v.description('Media type')),
    position: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Gallery entry position (sort order)'),
    ),
    types: v.pipe(
      v.array(v.string()),
      v.description('Gallery entry image types (thumbnail, image, small_image etc)'),
    ),
  }),
  v.description(''),
)

export type CatalogDataProductAttributeMediaGalleryEntryInterface = v.InferOutput<
  typeof CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema
>

export const CatalogDataProductAttributeSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(CatalogDataProductAttributeInterfaceSchema),
      v.description('Attributes list.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(''),
)

export type CatalogDataProductAttributeSearchResultsInterface = v.InferOutput<
  typeof CatalogDataProductAttributeSearchResultsInterfaceSchema
>

export const CatalogDataProductAttributeTypeExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeTypeInterface',
  ),
)

export type CatalogDataProductAttributeTypeExtensionInterface = v.InferOutput<
  typeof CatalogDataProductAttributeTypeExtensionInterfaceSchema
>

export const CatalogDataProductAttributeTypeInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(CatalogDataProductAttributeTypeExtensionInterfaceSchema),
    label: v.pipe(v.string(), v.description('Type label')),
    value: v.pipe(v.string(), v.description('Value')),
  }),
  v.description(''),
)

export type CatalogDataProductAttributeTypeInterface = v.InferOutput<
  typeof CatalogDataProductAttributeTypeInterfaceSchema
>

export const CatalogDataProductCustomOptionExtensionInterfaceSchema = v.pipe(
  v.partial(v.object({ vertex_flex_field: v.string() })),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionInterface',
  ),
)

export type CatalogDataProductCustomOptionExtensionInterface = v.InferOutput<
  typeof CatalogDataProductCustomOptionExtensionInterfaceSchema
>

export const CatalogDataProductCustomOptionValuesInterfaceSchema = v.pipe(
  v.object({
    option_type_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Option type id')),
    ),
    price: v.pipe(v.number(), v.description('Price')),
    price_type: v.pipe(v.string(), v.description('Price type')),
    sku: v.optional(v.pipe(v.string(), v.description('Sku'))),
    sort_order: v.pipe(v.pipe(v.number(), v.integer()), v.description('Sort order')),
    title: v.pipe(v.string(), v.description('Option title')),
  }),
  v.description(''),
)

export type CatalogDataProductCustomOptionValuesInterface = v.InferOutput<
  typeof CatalogDataProductCustomOptionValuesInterfaceSchema
>

export const CatalogDataProductCustomOptionInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(CatalogDataProductCustomOptionExtensionInterfaceSchema),
    file_extension: v.optional(v.string()),
    image_size_x: v.optional(v.pipe(v.number(), v.integer())),
    image_size_y: v.optional(v.pipe(v.number(), v.integer())),
    is_require: v.pipe(v.boolean(), v.description('Is require')),
    max_characters: v.optional(v.pipe(v.number(), v.integer())),
    option_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Option id'))),
    price: v.optional(v.pipe(v.number(), v.description('Price'))),
    price_type: v.optional(v.pipe(v.string(), v.description('Price type'))),
    product_sku: v.pipe(v.string(), v.description('Product SKU')),
    sku: v.optional(v.pipe(v.string(), v.description('Sku'))),
    sort_order: v.pipe(v.pipe(v.number(), v.integer()), v.description('Sort order')),
    title: v.pipe(v.string(), v.description('Option title')),
    type: v.pipe(v.string(), v.description('Option type')),
    values: v.optional(v.array(CatalogDataProductCustomOptionValuesInterfaceSchema)),
  }),
  v.description(''),
)

export type CatalogDataProductCustomOptionInterface = v.InferOutput<
  typeof CatalogDataProductCustomOptionInterfaceSchema
>

export const CatalogDataProductCustomOptionTypeExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionTypeInterface',
  ),
)

export type CatalogDataProductCustomOptionTypeExtensionInterface = v.InferOutput<
  typeof CatalogDataProductCustomOptionTypeExtensionInterfaceSchema
>

export const CatalogDataProductCustomOptionTypeInterfaceSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('Option type code')),
    extension_attributes: v.optional(CatalogDataProductCustomOptionTypeExtensionInterfaceSchema),
    group: v.pipe(v.string(), v.description('Option type group')),
    label: v.pipe(v.string(), v.description('Option type label')),
  }),
  v.description(''),
)

export type CatalogDataProductCustomOptionTypeInterface = v.InferOutput<
  typeof CatalogDataProductCustomOptionTypeInterfaceSchema
>

export const ConfigurableProductDataOptionExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionInterface',
  ),
)

export type ConfigurableProductDataOptionExtensionInterface = v.InferOutput<
  typeof ConfigurableProductDataOptionExtensionInterfaceSchema
>

export const ConfigurableProductDataOptionValueExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionValueInterface',
  ),
)

export type ConfigurableProductDataOptionValueExtensionInterface = v.InferOutput<
  typeof ConfigurableProductDataOptionValueExtensionInterfaceSchema
>

export const ConfigurableProductDataOptionValueInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(ConfigurableProductDataOptionValueExtensionInterfaceSchema),
    value_index: v.pipe(v.number(), v.integer()),
  }),
  v.description('Interface OptionValueInterface'),
)

export type ConfigurableProductDataOptionValueInterface = v.InferOutput<
  typeof ConfigurableProductDataOptionValueInterfaceSchema
>

export const ConfigurableProductDataOptionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      attribute_id: v.string(),
      extension_attributes: ConfigurableProductDataOptionExtensionInterfaceSchema,
      id: v.pipe(v.number(), v.integer()),
      is_use_default: v.boolean(),
      label: v.string(),
      position: v.pipe(v.number(), v.integer()),
      product_id: v.pipe(v.number(), v.integer()),
      values: v.array(ConfigurableProductDataOptionValueInterfaceSchema),
    }),
  ),
  v.description('Interface OptionInterface'),
)

export type ConfigurableProductDataOptionInterface = v.InferOutput<
  typeof ConfigurableProductDataOptionInterfaceSchema
>

export const DownloadableDataLinkExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\LinkInterface',
  ),
)

export type DownloadableDataLinkExtensionInterface = v.InferOutput<
  typeof DownloadableDataLinkExtensionInterfaceSchema
>

export const DownloadableDataFileContentExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\File\\ContentInterface',
  ),
)

export type DownloadableDataFileContentExtensionInterface = v.InferOutput<
  typeof DownloadableDataFileContentExtensionInterfaceSchema
>

export const DownloadableDataFileContentInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(DownloadableDataFileContentExtensionInterfaceSchema),
    file_data: v.pipe(v.string(), v.description('Data (base64 encoded content)')),
    name: v.pipe(v.string(), v.description('File name')),
  }),
  v.description(''),
)

export type DownloadableDataFileContentInterface = v.InferOutput<
  typeof DownloadableDataFileContentInterfaceSchema
>

export const DownloadableDataLinkInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(DownloadableDataLinkExtensionInterfaceSchema),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Sample(or link) id'))),
    is_shareable: v.pipe(v.pipe(v.number(), v.integer()), v.description('Shareable status')),
    link_file: v.optional(v.pipe(v.string(), v.description('relative file path'))),
    link_file_content: v.optional(DownloadableDataFileContentInterfaceSchema),
    link_type: v.string(),
    link_url: v.optional(v.pipe(v.string(), v.description("Link url or null when type is 'file'"))),
    number_of_downloads: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Of downloads per user')),
    ),
    price: v.pipe(v.number(), v.description('Price')),
    sample_file: v.optional(v.pipe(v.string(), v.description('relative file path'))),
    sample_file_content: v.optional(DownloadableDataFileContentInterfaceSchema),
    sample_type: v.string(),
    sample_url: v.optional(v.pipe(v.string(), v.description('file URL'))),
    sort_order: v.pipe(v.number(), v.integer()),
    title: v.optional(v.string()),
  }),
  v.description(''),
)

export type DownloadableDataLinkInterface = v.InferOutput<
  typeof DownloadableDataLinkInterfaceSchema
>

export const DownloadableDataSampleExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\SampleInterface',
  ),
)

export type DownloadableDataSampleExtensionInterface = v.InferOutput<
  typeof DownloadableDataSampleExtensionInterfaceSchema
>

export const DownloadableDataSampleInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(DownloadableDataSampleExtensionInterfaceSchema),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Sample(or link) id'))),
    sample_file: v.optional(v.pipe(v.string(), v.description('relative file path'))),
    sample_file_content: v.optional(DownloadableDataFileContentInterfaceSchema),
    sample_type: v.string(),
    sample_url: v.optional(v.pipe(v.string(), v.description('file URL'))),
    sort_order: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order index for sample')),
    title: v.pipe(v.string(), v.description('Title')),
  }),
  v.description(''),
)

export type DownloadableDataSampleInterface = v.InferOutput<
  typeof DownloadableDataSampleInterfaceSchema
>

export const GiftCardDataGiftcardAmountExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftcardAmountInterface',
  ),
)

export type GiftCardDataGiftcardAmountExtensionInterface = v.InferOutput<
  typeof GiftCardDataGiftcardAmountExtensionInterfaceSchema
>

export const GiftCardDataGiftcardAmountInterfaceSchema = v.pipe(
  v.object({
    attribute_id: v.pipe(v.number(), v.integer()),
    extension_attributes: v.optional(GiftCardDataGiftcardAmountExtensionInterfaceSchema),
    value: v.number(),
    website_id: v.pipe(v.number(), v.integer()),
    website_value: v.number(),
  }),
  v.description(
    'Interface GiftcardAmountInterface: this interface is used to serialize and deserialize EAV attribute giftcard_amounts',
  ),
)

export type GiftCardDataGiftcardAmountInterface = v.InferOutput<
  typeof GiftCardDataGiftcardAmountInterfaceSchema
>

export const CatalogInventoryDataStockItemExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockItemInterface',
  ),
)

export type CatalogInventoryDataStockItemExtensionInterface = v.InferOutput<
  typeof CatalogInventoryDataStockItemExtensionInterfaceSchema
>

export const CatalogInventoryDataStockItemInterfaceSchema = v.pipe(
  v.object({
    backorders: v.pipe(v.pipe(v.number(), v.integer()), v.description('Backorders status')),
    enable_qty_increments: v.pipe(
      v.boolean(),
      v.description('Whether Quantity Increments is enabled'),
    ),
    extension_attributes: v.optional(CatalogInventoryDataStockItemExtensionInterfaceSchema),
    is_decimal_divided: v.boolean(),
    is_in_stock: v.pipe(v.boolean(), v.description('Stock Availability')),
    is_qty_decimal: v.boolean(),
    item_id: v.optional(v.pipe(v.number(), v.integer())),
    low_stock_date: v.string(),
    manage_stock: v.pipe(v.boolean(), v.description('Can Manage Stock')),
    max_sale_qty: v.pipe(
      v.number(),
      v.description('Maximum Qty Allowed in Shopping Cart data wrapper'),
    ),
    min_qty: v.pipe(
      v.number(),
      v.description('Minimal quantity available for item status in stock'),
    ),
    min_sale_qty: v.pipe(
      v.number(),
      v.description('Minimum Qty Allowed in Shopping Cart or NULL when there is no limitation'),
    ),
    notify_stock_qty: v.pipe(v.number(), v.description('Notify for Quantity Below data wrapper')),
    product_id: v.optional(v.pipe(v.number(), v.integer())),
    qty: v.number(),
    qty_increments: v.pipe(v.number(), v.description('Quantity Increments data wrapper')),
    show_default_notification_message: v.boolean(),
    stock_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Stock identifier')),
    ),
    stock_status_changed_auto: v.pipe(v.number(), v.integer()),
    use_config_backorders: v.boolean(),
    use_config_enable_qty_inc: v.boolean(),
    use_config_manage_stock: v.boolean(),
    use_config_max_sale_qty: v.boolean(),
    use_config_min_qty: v.boolean(),
    use_config_min_sale_qty: v.pipe(v.number(), v.integer()),
    use_config_notify_stock_qty: v.boolean(),
    use_config_qty_increments: v.boolean(),
  }),
  v.description('Interface StockItem'),
)

export type CatalogInventoryDataStockItemInterface = v.InferOutput<
  typeof CatalogInventoryDataStockItemInterfaceSchema
>

export const CatalogDataProductExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      bundle_product_options: v.array(BundleDataOptionInterfaceSchema),
      category_links: v.array(CatalogDataCategoryLinkInterfaceSchema),
      configurable_product_links: v.array(v.pipe(v.number(), v.integer())),
      configurable_product_options: v.array(ConfigurableProductDataOptionInterfaceSchema),
      downloadable_product_links: v.array(DownloadableDataLinkInterfaceSchema),
      downloadable_product_samples: v.array(DownloadableDataSampleInterfaceSchema),
      giftcard_amounts: v.array(GiftCardDataGiftcardAmountInterfaceSchema),
      stock_item: CatalogInventoryDataStockItemInterfaceSchema,
      website_ids: v.array(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductInterface',
  ),
)

export type CatalogDataProductExtensionInterface = v.InferOutput<
  typeof CatalogDataProductExtensionInterfaceSchema
>

export const CatalogDataProductLinkExtensionInterfaceSchema = v.pipe(
  v.partial(v.object({ qty: v.number() })),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkInterface',
  ),
)

export type CatalogDataProductLinkExtensionInterface = v.InferOutput<
  typeof CatalogDataProductLinkExtensionInterfaceSchema
>

export const CatalogDataProductLinkInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(CatalogDataProductLinkExtensionInterfaceSchema),
    link_type: v.pipe(v.string(), v.description('Link type')),
    linked_product_sku: v.pipe(v.string(), v.description('Linked product sku')),
    linked_product_type: v.pipe(
      v.string(),
      v.description('Linked product type (simple, virtual, etc)'),
    ),
    position: v.pipe(v.pipe(v.number(), v.integer()), v.description('Linked item position')),
    sku: v.pipe(v.string(), v.description('SKU')),
  }),
  v.description(''),
)

export type CatalogDataProductLinkInterface = v.InferOutput<
  typeof CatalogDataProductLinkInterfaceSchema
>

export const CatalogDataProductTierPriceExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({ percentage_value: v.number(), website_id: v.pipe(v.number(), v.integer()) }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTierPriceInterface',
  ),
)

export type CatalogDataProductTierPriceExtensionInterface = v.InferOutput<
  typeof CatalogDataProductTierPriceExtensionInterfaceSchema
>

export const CatalogDataProductTierPriceInterfaceSchema = v.pipe(
  v.object({
    customer_group_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer group id')),
    extension_attributes: v.optional(CatalogDataProductTierPriceExtensionInterfaceSchema),
    qty: v.pipe(v.number(), v.description('Tier qty')),
    value: v.pipe(v.number(), v.description('Price value')),
  }),
  v.description(''),
)

export type CatalogDataProductTierPriceInterface = v.InferOutput<
  typeof CatalogDataProductTierPriceInterfaceSchema
>

export const CatalogDataProductInterfaceSchema = v.pipe(
  v.object({
    attribute_set_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Attribute set id')),
    ),
    created_at: v.optional(v.pipe(v.string(), v.description('Created date'))),
    custom_attributes: v.optional(
      v.pipe(
        v.array(FrameworkAttributeInterfaceSchema),
        v.description('Custom attributes values.'),
      ),
    ),
    extension_attributes: v.optional(CatalogDataProductExtensionInterfaceSchema),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Id'))),
    media_gallery_entries: v.optional(
      v.pipe(
        v.array(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema),
        v.description('Media gallery entries'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name'))),
    options: v.optional(
      v.pipe(
        v.array(CatalogDataProductCustomOptionInterfaceSchema),
        v.description('List of product options'),
      ),
    ),
    price: v.optional(v.pipe(v.number(), v.description('Price'))),
    product_links: v.optional(
      v.pipe(v.array(CatalogDataProductLinkInterfaceSchema), v.description('Product links info')),
    ),
    sku: v.pipe(v.string(), v.description('Sku')),
    status: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Status'))),
    tier_prices: v.optional(
      v.pipe(
        v.array(CatalogDataProductTierPriceInterfaceSchema),
        v.description('List of product tier prices'),
      ),
    ),
    type_id: v.optional(v.pipe(v.string(), v.description('Type id'))),
    updated_at: v.optional(v.pipe(v.string(), v.description('Updated date'))),
    visibility: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Visibility'))),
    weight: v.optional(v.pipe(v.number(), v.description('Weight'))),
  }),
  v.description(''),
)

export type CatalogDataProductInterface = v.InferOutput<typeof CatalogDataProductInterfaceSchema>

export const CatalogDataProductLinkAttributeExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkAttributeInterface',
  ),
)

export type CatalogDataProductLinkAttributeExtensionInterface = v.InferOutput<
  typeof CatalogDataProductLinkAttributeExtensionInterfaceSchema
>

export const CatalogDataProductLinkAttributeInterfaceSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('Attribute code')),
    extension_attributes: v.optional(CatalogDataProductLinkAttributeExtensionInterfaceSchema),
    type: v.pipe(v.string(), v.description('Attribute type')),
  }),
  v.description(''),
)

export type CatalogDataProductLinkAttributeInterface = v.InferOutput<
  typeof CatalogDataProductLinkAttributeInterfaceSchema
>

export const CatalogDataProductLinkTypeExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkTypeInterface',
  ),
)

export type CatalogDataProductLinkTypeExtensionInterface = v.InferOutput<
  typeof CatalogDataProductLinkTypeExtensionInterfaceSchema
>

export const CatalogDataProductLinkTypeInterfaceSchema = v.pipe(
  v.object({
    code: v.pipe(v.pipe(v.number(), v.integer()), v.description('Link type code')),
    extension_attributes: v.optional(CatalogDataProductLinkTypeExtensionInterfaceSchema),
    name: v.pipe(v.string(), v.description('Link type name')),
  }),
  v.description(''),
)

export type CatalogDataProductLinkTypeInterface = v.InferOutput<
  typeof CatalogDataProductLinkTypeInterfaceSchema
>

export const ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\ConfigurableItemOptionValueInterface',
  ),
)

export type ConfigurableProductDataConfigurableItemOptionValueExtensionInterface = v.InferOutput<
  typeof ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema
>

export const ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(
      ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema,
    ),
    option_id: v.pipe(v.string(), v.description('Option SKU')),
    option_value: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Item id'))),
  }),
  v.description('Interface ConfigurableItemOptionValueInterface'),
)

export type ConfigurableProductDataConfigurableItemOptionValueInterface = v.InferOutput<
  typeof ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema
>

export const DownloadableDataDownloadableOptionInterfaceSchema = v.pipe(
  v.object({
    downloadable_links: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('The list of downloadable links'),
    ),
  }),
  v.description('Downloadable Option'),
)

export type DownloadableDataDownloadableOptionInterface = v.InferOutput<
  typeof DownloadableDataDownloadableOptionInterfaceSchema
>

export const GiftCardDataGiftCardOptionExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftCardOptionInterface',
  ),
)

export type GiftCardDataGiftCardOptionExtensionInterface = v.InferOutput<
  typeof GiftCardDataGiftCardOptionExtensionInterfaceSchema
>

export const GiftCardDataGiftCardOptionInterfaceSchema = v.pipe(
  v.object({
    custom_giftcard_amount: v.optional(
      v.pipe(v.number(), v.description('Gift card open amount value.')),
    ),
    extension_attributes: v.optional(GiftCardDataGiftCardOptionExtensionInterfaceSchema),
    giftcard_amount: v.pipe(v.string(), v.description('Gift card amount.')),
    giftcard_message: v.optional(v.pipe(v.string(), v.description('Giftcard message.'))),
    giftcard_recipient_email: v.pipe(v.string(), v.description('Gift card recipient email.')),
    giftcard_recipient_name: v.pipe(v.string(), v.description('Gift card recipient name.')),
    giftcard_sender_email: v.pipe(v.string(), v.description('Gift card sender email.')),
    giftcard_sender_name: v.pipe(v.string(), v.description('Gift card sender name.')),
  }),
  v.description('Interface GiftCardOptionInterface'),
)

export type GiftCardDataGiftCardOptionInterface = v.InferOutput<
  typeof GiftCardDataGiftCardOptionInterfaceSchema
>

export const CatalogDataProductOptionExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      bundle_options: v.array(BundleDataBundleOptionInterfaceSchema),
      configurable_item_options: v.array(
        ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema,
      ),
      custom_options: v.array(CatalogDataCustomOptionInterfaceSchema),
      downloadable_option: DownloadableDataDownloadableOptionInterfaceSchema,
      giftcard_item_option: GiftCardDataGiftCardOptionInterfaceSchema,
    }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductOptionInterface',
  ),
)

export type CatalogDataProductOptionExtensionInterface = v.InferOutput<
  typeof CatalogDataProductOptionExtensionInterfaceSchema
>

export const CatalogDataProductOptionInterfaceSchema = v.pipe(
  v.partial(v.object({ extension_attributes: CatalogDataProductOptionExtensionInterfaceSchema })),
  v.description('Product option interface'),
)

export type CatalogDataProductOptionInterface = v.InferOutput<
  typeof CatalogDataProductOptionInterfaceSchema
>

export const CatalogDataProductRenderButtonExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ButtonInterface',
  ),
)

export type CatalogDataProductRenderButtonExtensionInterface = v.InferOutput<
  typeof CatalogDataProductRenderButtonExtensionInterfaceSchema
>

export const CatalogDataProductRenderButtonInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(CatalogDataProductRenderButtonExtensionInterfaceSchema),
    post_data: v.pipe(v.string(), v.description('Post data')),
    required_options: v.pipe(
      v.boolean(),
      v.description('Flag whether a product has options or not'),
    ),
    url: v.pipe(v.string(), v.description('Url, needed to add product to cart')),
  }),
  v.description(
    'Button interface. This interface represents all manner of product buttons: add to cart, add to compare, etc... The buttons describes by this interface should have interaction with backend',
  ),
)

export type CatalogDataProductRenderButtonInterface = v.InferOutput<
  typeof CatalogDataProductRenderButtonInterfaceSchema
>

export const CatalogDataProductRenderExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      review_html: v.string(),
      wishlist_button: CatalogDataProductRenderButtonInterfaceSchema,
    }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRenderInterface',
  ),
)

export type CatalogDataProductRenderExtensionInterface = v.InferOutput<
  typeof CatalogDataProductRenderExtensionInterfaceSchema
>

export const CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\FormattedPriceInfoInterface',
  ),
)

export type CatalogDataProductRenderFormattedPriceInfoExtensionInterface = v.InferOutput<
  typeof CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema
>

export const CatalogDataProductRenderFormattedPriceInfoInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(
      CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema,
    ),
    final_price: v.pipe(v.string(), v.description('Html with final price')),
    max_price: v.pipe(v.string(), v.description('Max price of a product')),
    max_regular_price: v.pipe(v.string(), v.description('Max regular price')),
    minimal_price: v.pipe(
      v.string(),
      v.description('The minimal price of the product or variation'),
    ),
    minimal_regular_price: v.pipe(v.string(), v.description('Minimal regular price')),
    regular_price: v.pipe(
      v.string(),
      v.description(
        'Price - is price of product without discounts and special price with taxes and fixed product tax',
      ),
    ),
    special_price: v.pipe(v.string(), v.description('Special price')),
  }),
  v.description(
    'Formatted Price interface. Aggregate formatted html with price representations. E.g.: <span class="price">$9.00</span> Consider currency, rounding and html',
  ),
)

export type CatalogDataProductRenderFormattedPriceInfoInterface = v.InferOutput<
  typeof CatalogDataProductRenderFormattedPriceInfoInterfaceSchema
>

export const CatalogDataProductRenderImageExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ImageInterface',
  ),
)

export type CatalogDataProductRenderImageExtensionInterface = v.InferOutput<
  typeof CatalogDataProductRenderImageExtensionInterfaceSchema
>

export const CatalogDataProductRenderImageInterfaceSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('Image code')),
    extension_attributes: v.optional(CatalogDataProductRenderImageExtensionInterfaceSchema),
    height: v.pipe(v.number(), v.description('Image height')),
    label: v.pipe(v.string(), v.description('Image label')),
    resized_height: v.pipe(v.number(), v.description('Resize height')),
    resized_width: v.pipe(v.number(), v.description('Resize width')),
    url: v.pipe(v.string(), v.description('Image url')),
    width: v.pipe(v.number(), v.description('Image width in px')),
  }),
  v.description(
    'Product Render image interface. Represents physical characteristics of image, that can be used in product listing or product view',
  ),
)

export type CatalogDataProductRenderImageInterface = v.InferOutput<
  typeof CatalogDataProductRenderImageInterfaceSchema
>

export const MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Msrp\\Api\\Data\\ProductRender\\MsrpPriceInfoInterface',
  ),
)

export type MsrpDataProductRenderMsrpPriceInfoExtensionInterface = v.InferOutput<
  typeof MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema
>

export const MsrpDataProductRenderMsrpPriceInfoInterfaceSchema = v.pipe(
  v.object({
    explanation_message: v.string(),
    extension_attributes: v.optional(MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema),
    is_applicable: v.string(),
    is_shown_price_on_gesture: v.string(),
    msrp_message: v.string(),
    msrp_price: v.string(),
  }),
  v.description('Price interface.'),
)

export type MsrpDataProductRenderMsrpPriceInfoInterface = v.InferOutput<
  typeof MsrpDataProductRenderMsrpPriceInfoInterfaceSchema
>

export const WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Weee\\Api\\Data\\ProductRender\\WeeeAdjustmentAttributeInterface',
  ),
)

export type WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterface = v.InferOutput<
  typeof WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema
>

export const WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema = v.pipe(
  v.object({
    amount: v.pipe(v.string(), v.description('Weee attribute amount')),
    amount_excl_tax: v.pipe(v.string(), v.description('Product amount exclude tax')),
    attribute_code: v.pipe(v.string(), v.description('Weee attribute code')),
    extension_attributes: WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema,
    tax_amount: v.pipe(
      v.string(),
      v.description('Tax which is calculated to fixed product tax attribute'),
    ),
    tax_amount_incl_tax: v.pipe(v.string(), v.description('Tax amount of weee attribute')),
  }),
  v.description('List of all weee attributes, their amounts, etc.., that product has'),
)

export type WeeeDataProductRenderWeeeAdjustmentAttributeInterface = v.InferOutput<
  typeof WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema
>

type CatalogDataProductRenderPriceInfoInterfaceType = {
  extension_attributes?:
    | v.InferOutput<typeof CatalogDataProductRenderPriceInfoExtensionInterfaceSchema>
    | undefined
  final_price: number
  formatted_prices: v.InferOutput<typeof CatalogDataProductRenderFormattedPriceInfoInterfaceSchema>
  max_price: number
  max_regular_price: number
  minimal_price: number
  minimal_regular_price: number
  regular_price: number
  special_price: number
}

export const CatalogDataProductRenderPriceInfoInterfaceSchema: v.GenericSchema<CatalogDataProductRenderPriceInfoInterfaceType> =
  v.pipe(
    v.object({
      extension_attributes: v.optional(
        v.lazy(() => CatalogDataProductRenderPriceInfoExtensionInterfaceSchema),
      ),
      final_price: v.pipe(v.number(), v.description('Final price')),
      formatted_prices: CatalogDataProductRenderFormattedPriceInfoInterfaceSchema,
      max_price: v.pipe(v.number(), v.description('Max price of a product')),
      max_regular_price: v.pipe(v.number(), v.description('Max regular price')),
      minimal_price: v.number(),
      minimal_regular_price: v.pipe(v.number(), v.description('Minimal regular price')),
      regular_price: v.pipe(v.number(), v.description('Regular price')),
      special_price: v.pipe(v.number(), v.description('Special price')),
    }),
    v.description('Price interface.'),
  )

export type CatalogDataProductRenderPriceInfoInterface = v.InferOutput<
  typeof CatalogDataProductRenderPriceInfoInterfaceSchema
>

type CatalogDataProductRenderPriceInfoExtensionInterfaceType = {
  msrp?: v.InferOutput<typeof MsrpDataProductRenderMsrpPriceInfoInterfaceSchema> | undefined
  tax_adjustments?:
    | v.InferOutput<typeof CatalogDataProductRenderPriceInfoInterfaceSchema>
    | undefined
  weee_adjustment?: string | undefined
  weee_attributes?:
    | v.InferOutput<typeof WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema>[]
    | undefined
}

export const CatalogDataProductRenderPriceInfoExtensionInterfaceSchema: v.GenericSchema<CatalogDataProductRenderPriceInfoExtensionInterfaceType> =
  v.pipe(
    v.partial(
      v.object({
        msrp: MsrpDataProductRenderMsrpPriceInfoInterfaceSchema,
        tax_adjustments: v.lazy(() => CatalogDataProductRenderPriceInfoInterfaceSchema),
        weee_adjustment: v.string(),
        weee_attributes: v.array(WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema),
      }),
    ),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\PriceInfoInterface',
    ),
  )

export type CatalogDataProductRenderPriceInfoExtensionInterface = v.InferOutput<
  typeof CatalogDataProductRenderPriceInfoExtensionInterfaceSchema
>

export const CatalogDataProductRenderInterfaceSchema = v.pipe(
  v.object({
    add_to_cart_button: CatalogDataProductRenderButtonInterfaceSchema,
    add_to_compare_button: CatalogDataProductRenderButtonInterfaceSchema,
    currency_code: v.pipe(v.string(), v.description('Current or desired currency code to product')),
    extension_attributes: CatalogDataProductRenderExtensionInterfaceSchema,
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Product identifier')),
    images: v.pipe(
      v.array(CatalogDataProductRenderImageInterfaceSchema),
      v.description('Enough information, that needed to render image on front'),
    ),
    is_salable: v.pipe(
      v.string(),
      v.description('Information about product saleability (In Stock)'),
    ),
    name: v.pipe(v.string(), v.description('Product name')),
    price_info: CatalogDataProductRenderPriceInfoInterfaceSchema,
    store_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Information about current store id or requested store id'),
    ),
    type: v.pipe(
      v.string(),
      v.description('Product type. Such as bundle, grouped, simple, etc...'),
    ),
    url: v.pipe(v.string(), v.description('Product url')),
  }),
  v.description(
    'Represents Data Object which holds enough information to render product This information is put into part as Add To Cart or Add to Compare Data or Price Data',
  ),
)

export type CatalogDataProductRenderInterface = v.InferOutput<
  typeof CatalogDataProductRenderInterfaceSchema
>

export const CatalogDataProductRenderSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(CatalogDataProductRenderInterfaceSchema),
      v.description('List of products rendered information'),
    ),
  }),
  v.description('Dto that holds render information about products'),
)

export type CatalogDataProductRenderSearchResultsInterface = v.InferOutput<
  typeof CatalogDataProductRenderSearchResultsInterfaceSchema
>

export const CatalogDataProductSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(CatalogDataProductInterfaceSchema), v.description('Attributes list.')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(''),
)

export type CatalogDataProductSearchResultsInterface = v.InferOutput<
  typeof CatalogDataProductSearchResultsInterfaceSchema
>

export const CatalogDataProductTypeExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTypeInterface',
  ),
)

export type CatalogDataProductTypeExtensionInterface = v.InferOutput<
  typeof CatalogDataProductTypeExtensionInterfaceSchema
>

export const CatalogDataProductTypeInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(CatalogDataProductTypeExtensionInterfaceSchema),
    label: v.pipe(v.string(), v.description('Product type label')),
    name: v.pipe(v.string(), v.description('Product type code')),
  }),
  v.description('Product type details'),
)

export type CatalogDataProductTypeInterface = v.InferOutput<
  typeof CatalogDataProductTypeInterfaceSchema
>

export const CatalogDataProductWebsiteLinkInterfaceSchema = v.pipe(
  v.object({
    sku: v.string(),
    website_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Website ids')),
  }),
  v.description(''),
)

export type CatalogDataProductWebsiteLinkInterface = v.InferOutput<
  typeof CatalogDataProductWebsiteLinkInterfaceSchema
>

export const CatalogDataSpecialPriceExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\SpecialPriceInterface',
  ),
)

export type CatalogDataSpecialPriceExtensionInterface = v.InferOutput<
  typeof CatalogDataSpecialPriceExtensionInterfaceSchema
>

export const CatalogDataSpecialPriceInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(CatalogDataSpecialPriceExtensionInterfaceSchema),
    price: v.pipe(v.number(), v.description('Product special price value.')),
    price_from: v.pipe(
      v.string(),
      v.description('Start date for special price in Y-m-d H:i:s format.'),
    ),
    price_to: v.pipe(
      v.string(),
      v.description('End date for special price in Y-m-d H:i:s format.'),
    ),
    sku: v.pipe(v.string(), v.description('SKU of product, that contains special price value.')),
    store_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of store, that contains special price value.'),
    ),
  }),
  v.description(
    'Product Special Price Interface is used to encapsulate data that can be processed by efficient price API.',
  ),
)

export type CatalogDataSpecialPriceInterface = v.InferOutput<
  typeof CatalogDataSpecialPriceInterfaceSchema
>

export const CatalogDataTierPriceExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\TierPriceInterface',
  ),
)

export type CatalogDataTierPriceExtensionInterface = v.InferOutput<
  typeof CatalogDataTierPriceExtensionInterfaceSchema
>

export const CatalogDataTierPriceInterfaceSchema = v.pipe(
  v.object({
    customer_group: v.pipe(v.string(), v.description('Customer group.')),
    extension_attributes: v.optional(CatalogDataTierPriceExtensionInterfaceSchema),
    price: v.pipe(v.number(), v.description('Tier price.')),
    price_type: v.pipe(v.string(), v.description('Tier price type.')),
    quantity: v.pipe(v.number(), v.description('Quantity.')),
    sku: v.pipe(v.string(), v.description('SKU.')),
    website_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Website id.')),
  }),
  v.description('Tier price interface.'),
)

export type CatalogDataTierPriceInterface = v.InferOutput<
  typeof CatalogDataTierPriceInterfaceSchema
>

type FrameworkCriteriaInterfaceType = {
  criteria_list: FrameworkCriteriaInterfaceType[]
  filters: string[]
  limit: string[]
  mapper_interface_name: string
  orders: string[]
}

export const FrameworkCriteriaInterfaceSchema: v.GenericSchema<FrameworkCriteriaInterfaceType> =
  v.pipe(
    v.object({
      criteria_list: v.pipe(
        v.array(v.lazy(() => FrameworkCriteriaInterfaceSchema)),
        v.description('Criteria objects added to current Composite Criteria'),
      ),
      filters: v.pipe(v.array(v.string()), v.description('List of filters')),
      limit: v.pipe(v.array(v.string()), v.description('Limit')),
      mapper_interface_name: v.pipe(v.string(), v.description('Associated Mapper Interface name')),
      orders: v.pipe(v.array(v.string()), v.description('Ordering criteria')),
    }),
    v.description('Interface CriteriaInterface'),
  )

export type FrameworkCriteriaInterface = v.InferOutput<typeof FrameworkCriteriaInterfaceSchema>

export const CatalogInventoryStockItemCriteriaInterfaceSchema = v.pipe(
  v.object({
    criteria_list: v.pipe(
      v.array(FrameworkCriteriaInterfaceSchema),
      v.description('Criteria objects added to current Composite Criteria'),
    ),
    filters: v.pipe(v.array(v.string()), v.description('List of filters')),
    limit: v.pipe(v.array(v.string()), v.description('Limit')),
    mapper_interface_name: v.pipe(v.string(), v.description('Associated Mapper Interface name')),
    orders: v.pipe(v.array(v.string()), v.description('Ordering criteria')),
  }),
  v.description('Interface StockItemCriteriaInterface'),
)

export type CatalogInventoryStockItemCriteriaInterface = v.InferOutput<
  typeof CatalogInventoryStockItemCriteriaInterfaceSchema
>

export const CatalogInventoryDataStockItemCollectionInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(CatalogInventoryDataStockItemInterfaceSchema), v.description('Items')),
    search_criteria: CatalogInventoryStockItemCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface StockItemCollectionInterface'),
)

export type CatalogInventoryDataStockItemCollectionInterface = v.InferOutput<
  typeof CatalogInventoryDataStockItemCollectionInterfaceSchema
>

export const CatalogInventoryDataStockStatusExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockStatusInterface',
  ),
)

export type CatalogInventoryDataStockStatusExtensionInterface = v.InferOutput<
  typeof CatalogInventoryDataStockStatusExtensionInterfaceSchema
>

export const CatalogInventoryDataStockStatusInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(CatalogInventoryDataStockStatusExtensionInterfaceSchema),
    product_id: v.pipe(v.number(), v.integer()),
    qty: v.pipe(v.number(), v.integer()),
    stock_id: v.pipe(v.number(), v.integer()),
    stock_item: CatalogInventoryDataStockItemInterfaceSchema,
    stock_status: v.pipe(v.number(), v.integer()),
  }),
  v.description('Interface StockStatusInterface'),
)

export type CatalogInventoryDataStockStatusInterface = v.InferOutput<
  typeof CatalogInventoryDataStockStatusInterfaceSchema
>

export const CheckoutAgreementsDataAgreementExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\CheckoutAgreements\\Api\\Data\\AgreementInterface',
  ),
)

export type CheckoutAgreementsDataAgreementExtensionInterface = v.InferOutput<
  typeof CheckoutAgreementsDataAgreementExtensionInterfaceSchema
>

export const CheckoutAgreementsDataAgreementInterfaceSchema = v.pipe(
  v.object({
    agreement_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Agreement ID.')),
    checkbox_text: v.pipe(v.string(), v.description('Agreement checkbox text.')),
    content: v.pipe(v.string(), v.description('Agreement content.')),
    content_height: v.optional(
      v.pipe(v.string(), v.description('Agreement content height. Otherwise, null.')),
    ),
    extension_attributes: v.optional(CheckoutAgreementsDataAgreementExtensionInterfaceSchema),
    is_active: v.pipe(v.boolean(), v.description('Agreement status.')),
    is_html: v.pipe(v.boolean(), v.description('* true - HTML. * false - plain text.')),
    mode: v.pipe(v.pipe(v.number(), v.integer()), v.description('The agreement applied mode.')),
    name: v.pipe(v.string(), v.description('Agreement name.')),
  }),
  v.description('Interface AgreementInterface'),
)

export type CheckoutAgreementsDataAgreementInterface = v.InferOutput<
  typeof CheckoutAgreementsDataAgreementInterfaceSchema
>

export const CheckoutDataPaymentDetailsExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\PaymentDetailsInterface',
  ),
)

export type CheckoutDataPaymentDetailsExtensionInterface = v.InferOutput<
  typeof CheckoutDataPaymentDetailsExtensionInterfaceSchema
>

export const QuoteDataPaymentMethodInterfaceSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('Payment method code')),
    title: v.pipe(v.string(), v.description('Payment method title')),
  }),
  v.description('Interface PaymentMethodInterface'),
)

export type QuoteDataPaymentMethodInterface = v.InferOutput<
  typeof QuoteDataPaymentMethodInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema = v.pipe(
  v.object({
    base_cost_total: v.pipe(v.number(), v.description('Total cost for quote in base currency.')),
    base_original_price_incl_tax: v.pipe(
      v.number(),
      v.description('Original price with included tax for quote in base currency.'),
    ),
    base_original_tax: v.pipe(
      v.number(),
      v.description('Original tax amount for quote in base currency.'),
    ),
    base_original_total: v.pipe(
      v.number(),
      v.description('Original quote total in base currency.'),
    ),
    base_to_quote_rate: v.pipe(v.number(), v.description('Base currency to quote currency rate.')),
    cost_total: v.pipe(v.number(), v.description('Total cost for quote.')),
    created_at: v.pipe(v.string(), v.description('The cart creation date and time.')),
    customer_group: v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer group id.')),
    items_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of different items or products in the cart.'),
    ),
    negotiated_price_type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Negotiable quote type.'),
    ),
    negotiated_price_value: v.pipe(v.number(), v.description('Negotiable price value for quote.')),
    original_price_incl_tax: v.pipe(
      v.number(),
      v.description('Original price with included tax for quote.'),
    ),
    original_tax: v.pipe(v.number(), v.description('Original tax amount for quote.')),
    original_total: v.pipe(v.number(), v.description('Original quote total.')),
    quote_status: v.pipe(v.string(), v.description('Negotiable quote status.')),
    updated_at: v.pipe(v.string(), v.description('The cart last update date and time.')),
  }),
  v.description('Extension attribute for quote totals model.'),
)

export type NegotiableQuoteDataNegotiableQuoteTotalsInterface = v.InferOutput<
  typeof NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema
>

export const QuoteDataTotalsExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      base_customer_balance_amount: v.number(),
      base_reward_currency_amount: v.number(),
      coupon_label: v.string(),
      customer_balance_amount: v.number(),
      negotiable_quote_totals: NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema,
      reward_currency_amount: v.number(),
      reward_points_balance: v.number(),
    }),
  ),
  v.description('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsInterface'),
)

export type QuoteDataTotalsExtensionInterface = v.InferOutput<
  typeof QuoteDataTotalsExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemTotalsInterface',
  ),
)

export type NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterface = v.InferOutput<
  typeof NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema = v.pipe(
  v.object({
    base_cart_price: v.pipe(
      v.number(),
      v.description('Cart price for quote item in base currency.'),
    ),
    base_cart_price_incl_tax: v.pipe(
      v.number(),
      v.description('Cart price with included tax for quote item in base currency.'),
    ),
    base_cart_tax: v.pipe(
      v.number(),
      v.description('Tax from catalog price for quote item in base currency.'),
    ),
    base_catalog_price: v.pipe(
      v.number(),
      v.description('Catalog price for quote item in base currency.'),
    ),
    base_catalog_price_incl_tax: v.pipe(
      v.number(),
      v.description('Catalog price with included tax for quote item in base currency.'),
    ),
    cart_price: v.pipe(v.number(), v.description('Cart price for quote item.')),
    cart_price_incl_tax: v.pipe(
      v.number(),
      v.description('Cart price with included tax for quote item.'),
    ),
    cart_tax: v.pipe(v.number(), v.description('Tax from catalog price for quote item.')),
    catalog_price: v.pipe(v.number(), v.description('Catalog price for quote item.')),
    catalog_price_incl_tax: v.pipe(
      v.number(),
      v.description('Catalog price with included tax for quote item.'),
    ),
    cost: v.pipe(v.number(), v.description('Cost for quote item.')),
    extension_attributes: v.optional(
      NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema,
    ),
  }),
  v.description('Extension attribute for quote item totals model.'),
)

export type NegotiableQuoteDataNegotiableQuoteItemTotalsInterface = v.InferOutput<
  typeof NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema
>

export const QuoteDataTotalsItemExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      negotiable_quote_item_totals: NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema,
    }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsItemInterface',
  ),
)

export type QuoteDataTotalsItemExtensionInterface = v.InferOutput<
  typeof QuoteDataTotalsItemExtensionInterfaceSchema
>

export const QuoteDataTotalsItemInterfaceSchema = v.pipe(
  v.object({
    base_discount_amount: v.optional(
      v.pipe(v.number(), v.description('Discount amount in base currency. Otherwise, null.')),
    ),
    base_price: v.pipe(v.number(), v.description('Item price in base currency.')),
    base_price_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Price including tax in base currency. Otherwise, null.')),
    ),
    base_row_total: v.pipe(v.number(), v.description('Row total in base currency.')),
    base_row_total_incl_tax: v.optional(
      v.pipe(
        v.number(),
        v.description('Row total including tax in base currency. Otherwise, null.'),
      ),
    ),
    base_tax_amount: v.optional(
      v.pipe(v.number(), v.description('Tax amount in base currency. Otherwise, null.')),
    ),
    discount_amount: v.optional(
      v.pipe(v.number(), v.description('Discount amount in quote currency. Otherwise, null.')),
    ),
    discount_percent: v.optional(
      v.pipe(v.number(), v.description('Discount percent. Otherwise, null.')),
    ),
    extension_attributes: v.optional(QuoteDataTotalsItemExtensionInterfaceSchema),
    item_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Item id')),
    name: v.optional(v.pipe(v.string(), v.description('Product name. Otherwise, null.'))),
    options: v.pipe(v.string(), v.description('Item price in quote currency.')),
    price: v.pipe(v.number(), v.description('Item price in quote currency.')),
    price_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Price including tax in quote currency. Otherwise, null.')),
    ),
    qty: v.pipe(v.number(), v.description('Item quantity.')),
    row_total: v.pipe(v.number(), v.description('Row total in quote currency.')),
    row_total_incl_tax: v.optional(
      v.pipe(
        v.number(),
        v.description('Row total including tax in quote currency. Otherwise, null.'),
      ),
    ),
    row_total_with_discount: v.optional(
      v.pipe(
        v.number(),
        v.description('Row total with discount in quote currency. Otherwise, null.'),
      ),
    ),
    tax_amount: v.optional(
      v.pipe(v.number(), v.description('Tax amount in quote currency. Otherwise, null.')),
    ),
    tax_percent: v.optional(v.pipe(v.number(), v.description('Tax percent. Otherwise, null.'))),
    weee_tax_applied: v.pipe(v.string(), v.description('Item weee tax applied in quote currency.')),
    weee_tax_applied_amount: v.pipe(
      v.number(),
      v.description('Item weee tax applied amount in quote currency.'),
    ),
  }),
  v.description('Interface TotalsItemInterface'),
)

export type QuoteDataTotalsItemInterface = v.InferOutput<typeof QuoteDataTotalsItemInterfaceSchema>

export const TaxDataGrandTotalRatesInterfaceSchema = v.pipe(
  v.object({
    percent: v.pipe(v.string(), v.description('Tax percentage value')),
    title: v.pipe(v.string(), v.description('Rate title')),
  }),
  v.description('Interface GrandTotalRatesInterface'),
)

export type TaxDataGrandTotalRatesInterface = v.InferOutput<
  typeof TaxDataGrandTotalRatesInterfaceSchema
>

export const TaxDataGrandTotalDetailsInterfaceSchema = v.pipe(
  v.object({
    amount: v.pipe(v.number(), v.description('Tax amount value')),
    group_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Group identifier')),
    rates: v.pipe(v.array(TaxDataGrandTotalRatesInterfaceSchema), v.description('Tax rates info')),
  }),
  v.description('Interface GrandTotalDetailsInterface'),
)

export type TaxDataGrandTotalDetailsInterface = v.InferOutput<
  typeof TaxDataGrandTotalDetailsInterfaceSchema
>

export const QuoteDataTotalSegmentExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      gift_cards: v.string(),
      gw_add_card: v.string(),
      gw_allow_gift_receipt: v.string(),
      gw_base_price: v.string(),
      gw_base_price_incl_tax: v.string(),
      gw_base_tax_amount: v.string(),
      gw_card_base_price: v.string(),
      gw_card_base_price_incl_tax: v.string(),
      gw_card_base_tax_amount: v.string(),
      gw_card_price: v.string(),
      gw_card_price_incl_tax: v.string(),
      gw_card_tax_amount: v.string(),
      gw_item_ids: v.array(v.string()),
      gw_items_base_price: v.string(),
      gw_items_base_price_incl_tax: v.string(),
      gw_items_base_tax_amount: v.string(),
      gw_items_price: v.string(),
      gw_items_price_incl_tax: v.string(),
      gw_items_tax_amount: v.string(),
      gw_order_id: v.string(),
      gw_price: v.string(),
      gw_price_incl_tax: v.string(),
      gw_tax_amount: v.string(),
      tax_grandtotal_details: v.array(TaxDataGrandTotalDetailsInterfaceSchema),
      vertex_tax_calculation_messages: v.array(v.string()),
    }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalSegmentInterface',
  ),
)

export type QuoteDataTotalSegmentExtensionInterface = v.InferOutput<
  typeof QuoteDataTotalSegmentExtensionInterfaceSchema
>

export const QuoteDataTotalSegmentInterfaceSchema = v.pipe(
  v.object({
    area: v.optional(v.pipe(v.string(), v.description('Display area code.'))),
    code: v.pipe(v.string(), v.description('Code')),
    extension_attributes: v.optional(QuoteDataTotalSegmentExtensionInterfaceSchema),
    title: v.optional(v.pipe(v.string(), v.description('Total title'))),
    value: v.pipe(v.number(), v.description('Total value')),
  }),
  v.description('Interface TotalsInterface'),
)

export type QuoteDataTotalSegmentInterface = v.InferOutput<
  typeof QuoteDataTotalSegmentInterfaceSchema
>

export const QuoteDataTotalsInterfaceSchema = v.pipe(
  v.object({
    base_currency_code: v.optional(v.pipe(v.string(), v.description('Base currency code'))),
    base_discount_amount: v.optional(
      v.pipe(v.number(), v.description('Discount amount in base currency')),
    ),
    base_grand_total: v.optional(v.pipe(v.number(), v.description('Grand total in base currency'))),
    base_shipping_amount: v.optional(
      v.pipe(v.number(), v.description('Shipping amount in base currency')),
    ),
    base_shipping_discount_amount: v.optional(
      v.pipe(v.number(), v.description('Shipping discount amount in base currency')),
    ),
    base_shipping_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Shipping including tax in base currency')),
    ),
    base_shipping_tax_amount: v.optional(
      v.pipe(v.number(), v.description('Shipping tax amount in base currency')),
    ),
    base_subtotal: v.optional(v.pipe(v.number(), v.description('Subtotal in base currency'))),
    base_subtotal_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Subtotal including tax in base currency')),
    ),
    base_subtotal_with_discount: v.optional(
      v.pipe(v.number(), v.description('Subtotal in base currency with applied discount')),
    ),
    base_tax_amount: v.optional(v.pipe(v.number(), v.description('Tax amount in base currency'))),
    coupon_code: v.optional(v.pipe(v.string(), v.description('Applied coupon code'))),
    discount_amount: v.optional(
      v.pipe(v.number(), v.description('Discount amount in quote currency')),
    ),
    extension_attributes: v.optional(QuoteDataTotalsExtensionInterfaceSchema),
    grand_total: v.optional(v.pipe(v.number(), v.description('Grand total in quote currency'))),
    items: v.optional(
      v.pipe(v.array(QuoteDataTotalsItemInterfaceSchema), v.description('Totals by items')),
    ),
    items_qty: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Items qty'))),
    quote_currency_code: v.optional(v.pipe(v.string(), v.description('Quote currency code'))),
    shipping_amount: v.optional(
      v.pipe(v.number(), v.description('Shipping amount in quote currency')),
    ),
    shipping_discount_amount: v.optional(
      v.pipe(v.number(), v.description('Shipping discount amount in quote currency')),
    ),
    shipping_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Shipping including tax in quote currency')),
    ),
    shipping_tax_amount: v.optional(
      v.pipe(v.number(), v.description('Shipping tax amount in quote currency')),
    ),
    subtotal: v.optional(v.pipe(v.number(), v.description('Subtotal in quote currency'))),
    subtotal_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Subtotal including tax in quote currency')),
    ),
    subtotal_with_discount: v.optional(
      v.pipe(v.number(), v.description('Subtotal in quote currency with applied discount')),
    ),
    tax_amount: v.optional(v.pipe(v.number(), v.description('Tax amount in quote currency'))),
    total_segments: v.pipe(
      v.array(QuoteDataTotalSegmentInterfaceSchema),
      v.description('Dynamically calculated totals'),
    ),
    weee_tax_applied_amount: v.pipe(
      v.number(),
      v.description('Item weee tax applied amount in quote currency.'),
    ),
  }),
  v.description('Interface TotalsInterface'),
)

export type QuoteDataTotalsInterface = v.InferOutput<typeof QuoteDataTotalsInterfaceSchema>

export const CheckoutDataPaymentDetailsInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(CheckoutDataPaymentDetailsExtensionInterfaceSchema),
    payment_methods: v.array(QuoteDataPaymentMethodInterfaceSchema),
    totals: QuoteDataTotalsInterfaceSchema,
  }),
  v.description('Interface PaymentDetailsInterface'),
)

export type CheckoutDataPaymentDetailsInterface = v.InferOutput<
  typeof CheckoutDataPaymentDetailsInterfaceSchema
>

export const CheckoutDataShippingInformationExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\ShippingInformationInterface',
  ),
)

export type CheckoutDataShippingInformationExtensionInterface = v.InferOutput<
  typeof CheckoutDataShippingInformationExtensionInterfaceSchema
>

export const QuoteDataAddressExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      checkout_fields: v.array(FrameworkAttributeInterfaceSchema),
      gift_registry_id: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\AddressInterface'),
)

export type QuoteDataAddressExtensionInterface = v.InferOutput<
  typeof QuoteDataAddressExtensionInterfaceSchema
>

export const QuoteDataAddressInterfaceSchema = v.pipe(
  v.object({
    city: v.pipe(v.string(), v.description('City name')),
    company: v.optional(v.pipe(v.string(), v.description('Company'))),
    country_id: v.pipe(v.string(), v.description('Country id')),
    custom_attributes: v.optional(
      v.pipe(
        v.array(FrameworkAttributeInterfaceSchema),
        v.description('Custom attributes values.'),
      ),
    ),
    customer_address_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer address id')),
    ),
    customer_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer id'))),
    email: v.pipe(v.string(), v.description('Billing/shipping email')),
    extension_attributes: v.optional(QuoteDataAddressExtensionInterfaceSchema),
    fax: v.optional(v.pipe(v.string(), v.description('Fax number'))),
    firstname: v.pipe(v.string(), v.description('First name')),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Id'))),
    lastname: v.pipe(v.string(), v.description('Last name')),
    middlename: v.optional(v.pipe(v.string(), v.description('Middle name'))),
    postcode: v.pipe(v.string(), v.description('Postcode')),
    prefix: v.optional(v.pipe(v.string(), v.description('Prefix'))),
    region: v.pipe(v.string(), v.description('Region name')),
    region_code: v.pipe(v.string(), v.description('Region code')),
    region_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Region id')),
    same_as_billing: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Same as billing flag')),
    ),
    save_in_address_book: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Save in address book flag')),
    ),
    street: v.pipe(v.array(v.string()), v.description('Street')),
    suffix: v.optional(v.pipe(v.string(), v.description('Suffix'))),
    telephone: v.pipe(v.string(), v.description('Telephone number')),
    vat_id: v.optional(v.pipe(v.string(), v.description('Vat id'))),
  }),
  v.description('Interface AddressInterface'),
)

export type QuoteDataAddressInterface = v.InferOutput<typeof QuoteDataAddressInterfaceSchema>

export const CheckoutDataShippingInformationInterfaceSchema = v.pipe(
  v.object({
    billing_address: v.optional(QuoteDataAddressInterfaceSchema),
    custom_attributes: v.optional(
      v.pipe(
        v.array(FrameworkAttributeInterfaceSchema),
        v.description('Custom attributes values.'),
      ),
    ),
    extension_attributes: v.optional(CheckoutDataShippingInformationExtensionInterfaceSchema),
    shipping_address: QuoteDataAddressInterfaceSchema,
    shipping_carrier_code: v.pipe(v.string(), v.description('Carrier code')),
    shipping_method_code: v.pipe(v.string(), v.description('Shipping method code')),
  }),
  v.description('Interface ShippingInformationInterface'),
)

export type CheckoutDataShippingInformationInterface = v.InferOutput<
  typeof CheckoutDataShippingInformationInterfaceSchema
>

export const CheckoutDataTotalsInformationExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\TotalsInformationInterface',
  ),
)

export type CheckoutDataTotalsInformationExtensionInterface = v.InferOutput<
  typeof CheckoutDataTotalsInformationExtensionInterfaceSchema
>

export const CheckoutDataTotalsInformationInterfaceSchema = v.pipe(
  v.object({
    address: QuoteDataAddressInterfaceSchema,
    custom_attributes: v.optional(
      v.pipe(
        v.array(FrameworkAttributeInterfaceSchema),
        v.description('Custom attributes values.'),
      ),
    ),
    extension_attributes: v.optional(CheckoutDataTotalsInformationExtensionInterfaceSchema),
    shipping_carrier_code: v.optional(v.pipe(v.string(), v.description('Carrier code'))),
    shipping_method_code: v.optional(v.pipe(v.string(), v.description('Shipping method code'))),
  }),
  v.description('Interface TotalsInformationInterface'),
)

export type CheckoutDataTotalsInformationInterface = v.InferOutput<
  typeof CheckoutDataTotalsInformationInterfaceSchema
>

export const CmsDataBlockInterfaceSchema = v.pipe(
  v.object({
    active: v.optional(v.pipe(v.boolean(), v.description('Active'))),
    content: v.optional(v.pipe(v.string(), v.description('Content'))),
    creation_time: v.optional(v.pipe(v.string(), v.description('Creation time'))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('ID'))),
    identifier: v.pipe(v.string(), v.description('Identifier')),
    title: v.optional(v.pipe(v.string(), v.description('Title'))),
    update_time: v.optional(v.pipe(v.string(), v.description('Update time'))),
  }),
  v.description('CMS block interface.'),
)

export type CmsDataBlockInterface = v.InferOutput<typeof CmsDataBlockInterfaceSchema>

export const CmsDataBlockSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(CmsDataBlockInterfaceSchema), v.description('Blocks list.')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface for cms block search results.'),
)

export type CmsDataBlockSearchResultsInterface = v.InferOutput<
  typeof CmsDataBlockSearchResultsInterfaceSchema
>

export const CmsDataPageInterfaceSchema = v.pipe(
  v.object({
    active: v.optional(v.pipe(v.boolean(), v.description('Active'))),
    content: v.optional(v.pipe(v.string(), v.description('Content'))),
    content_heading: v.optional(v.pipe(v.string(), v.description('Content heading'))),
    creation_time: v.optional(v.pipe(v.string(), v.description('Creation time'))),
    custom_layout_update_xml: v.optional(
      v.pipe(v.string(), v.description('Custom layout update xml')),
    ),
    custom_root_template: v.optional(v.pipe(v.string(), v.description('Custom root template'))),
    custom_theme: v.optional(v.pipe(v.string(), v.description('Custom theme'))),
    custom_theme_from: v.optional(v.pipe(v.string(), v.description('Custom theme from'))),
    custom_theme_to: v.optional(v.pipe(v.string(), v.description('Custom theme to'))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('ID'))),
    identifier: v.pipe(v.string(), v.description('Identifier')),
    layout_update_xml: v.optional(v.pipe(v.string(), v.description('Layout update xml'))),
    meta_description: v.optional(v.pipe(v.string(), v.description('Meta description'))),
    meta_keywords: v.optional(v.pipe(v.string(), v.description('Meta keywords'))),
    meta_title: v.optional(v.pipe(v.string(), v.description('Meta title'))),
    page_layout: v.optional(v.pipe(v.string(), v.description('Page layout'))),
    sort_order: v.optional(v.pipe(v.string(), v.description('Sort order'))),
    title: v.optional(v.pipe(v.string(), v.description('Title'))),
    update_time: v.optional(v.pipe(v.string(), v.description('Update time'))),
  }),
  v.description('CMS page interface.'),
)

export type CmsDataPageInterface = v.InferOutput<typeof CmsDataPageInterfaceSchema>

export const CmsDataPageSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(CmsDataPageInterfaceSchema), v.description('Pages list.')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface for cms page search results.'),
)

export type CmsDataPageSearchResultsInterface = v.InferOutput<
  typeof CmsDataPageSearchResultsInterfaceSchema
>

export const CompanyCreditDataCreditBalanceOptionsInterfaceSchema = v.pipe(
  v.object({
    currency_base: v.pipe(v.string(), v.description('Currency base.')),
    currency_display: v.pipe(v.string(), v.description('Currency display.')),
    order_increment: v.pipe(v.string(), v.description('Order increment.')),
    purchase_order: v.pipe(v.string(), v.description('Purchase order number.')),
  }),
  v.description('Credit balance data transfer object interface.'),
)

export type CompanyCreditDataCreditBalanceOptionsInterface = v.InferOutput<
  typeof CompanyCreditDataCreditBalanceOptionsInterfaceSchema
>

export const CompanyCreditDataCreditDataInterfaceSchema = v.pipe(
  v.object({
    available_limit: v.optional(v.pipe(v.number(), v.description('Available Limit.'))),
    balance: v.optional(v.pipe(v.number(), v.description('Balance.'))),
    company_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Company id.'))),
    credit_limit: v.optional(v.pipe(v.number(), v.description('Credit Limit.'))),
    currency_code: v.optional(v.pipe(v.string(), v.description('Currency Code.'))),
    exceed_limit: v.pipe(v.boolean(), v.description('Exceed Limit.')),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('ID.'))),
  }),
  v.description('Credit Data interface.'),
)

export type CompanyCreditDataCreditDataInterface = v.InferOutput<
  typeof CompanyCreditDataCreditDataInterfaceSchema
>

export const CompanyCreditDataCreditLimitExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\CompanyCredit\\Api\\Data\\CreditLimitInterface',
  ),
)

export type CompanyCreditDataCreditLimitExtensionInterface = v.InferOutput<
  typeof CompanyCreditDataCreditLimitExtensionInterfaceSchema
>

export const CompanyCreditDataCreditLimitInterfaceSchema = v.pipe(
  v.object({
    available_limit: v.optional(v.pipe(v.number(), v.description('Available Limit.'))),
    balance: v.optional(v.pipe(v.number(), v.description('Balance.'))),
    company_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Company id.'))),
    credit_comment: v.optional(
      v.pipe(v.string(), v.description('Credit comment for company credit history.')),
    ),
    credit_limit: v.optional(v.pipe(v.number(), v.description('Credit Limit.'))),
    currency_code: v.optional(v.pipe(v.string(), v.description('Currency Code.'))),
    exceed_limit: v.pipe(v.boolean(), v.description('Exceed Limit.')),
    extension_attributes: v.optional(CompanyCreditDataCreditLimitExtensionInterfaceSchema),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('ID.'))),
  }),
  v.description('Credit Limit data transfer object interface.'),
)

export type CompanyCreditDataCreditLimitInterface = v.InferOutput<
  typeof CompanyCreditDataCreditLimitInterfaceSchema
>

export const CompanyCreditDataCreditLimitSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(CompanyCreditDataCreditDataInterfaceSchema),
      v.description('Credit Limit list.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface for Credit Limit search results.'),
)

export type CompanyCreditDataCreditLimitSearchResultsInterface = v.InferOutput<
  typeof CompanyCreditDataCreditLimitSearchResultsInterfaceSchema
>

export const CompanyCreditDataHistoryDataInterfaceSchema = v.pipe(
  v.object({
    amount: v.pipe(v.number(), v.description('Amount.')),
    available_limit: v.optional(v.pipe(v.number(), v.description('Available limit.'))),
    balance: v.pipe(v.number(), v.description('Outstanding balance.')),
    comment: v.optional(v.pipe(v.string(), v.description('Comment.'))),
    company_credit_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Company credit id.')),
    ),
    credit_limit: v.pipe(v.number(), v.description('Credit limit.')),
    currency_credit: v.optional(v.pipe(v.string(), v.description('Currency code of credit.'))),
    currency_operation: v.optional(
      v.pipe(v.string(), v.description('Currency code of operation.')),
    ),
    datetime: v.optional(v.pipe(v.string(), v.description('Operation datetime.'))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('ID.'))),
    purchase_order: v.optional(v.pipe(v.string(), v.description('Purchase Order number.'))),
    rate: v.pipe(
      v.number(),
      v.description('Currency rate between credit and operation currencies.'),
    ),
    rate_credit: v.optional(
      v.pipe(v.number(), v.description('Rate between credit and base currencies.')),
    ),
    type: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Type of operation.'))),
    user_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('User Id.'))),
    user_type: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('User type: integration, admin, customer.'),
      ),
    ),
  }),
  v.description('History data transfer object interface.'),
)

export type CompanyCreditDataHistoryDataInterface = v.InferOutput<
  typeof CompanyCreditDataHistoryDataInterfaceSchema
>

export const CompanyCreditDataHistorySearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(CompanyCreditDataHistoryDataInterfaceSchema),
      v.description('History list.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface for History search results.'),
)

export type CompanyCreditDataHistorySearchResultsInterface = v.InferOutput<
  typeof CompanyCreditDataHistorySearchResultsInterfaceSchema
>

export const CompanyDataCompanyCustomerExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyCustomerInterface',
  ),
)

export type CompanyDataCompanyCustomerExtensionInterface = v.InferOutput<
  typeof CompanyDataCompanyCustomerExtensionInterfaceSchema
>

export const CompanyDataCompanyCustomerInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      company_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Company ID.')),
      customer_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer ID.')),
      extension_attributes: CompanyDataCompanyCustomerExtensionInterfaceSchema,
      job_title: v.pipe(v.string(), v.description('Get job title.')),
      status: v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer status.')),
      telephone: v.pipe(v.string(), v.description('Get telephone.')),
    }),
  ),
  v.description('Extended customer custom attributes interface.'),
)

export type CompanyDataCompanyCustomerInterface = v.InferOutput<
  typeof CompanyDataCompanyCustomerInterfaceSchema
>

export const NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CompanyQuoteConfigInterface',
  ),
)

export type NegotiableQuoteDataCompanyQuoteConfigExtensionInterface = v.InferOutput<
  typeof NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema
>

export const NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema = v.pipe(
  v.object({
    company_id: v.optional(v.pipe(v.string(), v.description('Company id'))),
    extension_attributes: v.optional(NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema),
    is_quote_enabled: v.pipe(v.boolean(), v.description('Quote enabled for company')),
  }),
  v.description('Interface CompanyQuoteConfigInterface'),
)

export type NegotiableQuoteDataCompanyQuoteConfigInterface = v.InferOutput<
  typeof NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema
>

export const CompanyDataCompanyExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      applicable_payment_method: v.pipe(v.number(), v.integer()),
      available_payment_methods: v.string(),
      quote_config: NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema,
      use_config_settings: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyInterface',
  ),
)

export type CompanyDataCompanyExtensionInterface = v.InferOutput<
  typeof CompanyDataCompanyExtensionInterfaceSchema
>

export const CompanyDataCompanyInterfaceSchema = v.pipe(
  v.object({
    city: v.optional(v.pipe(v.string(), v.description('City.'))),
    comment: v.optional(v.pipe(v.string(), v.description('Comment.'))),
    company_email: v.optional(v.pipe(v.string(), v.description('Company email.'))),
    company_name: v.optional(v.pipe(v.string(), v.description('Company name.'))),
    country_id: v.optional(v.pipe(v.string(), v.description('Country.'))),
    customer_group_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer Group Id.')),
    extension_attributes: v.optional(CompanyDataCompanyExtensionInterfaceSchema),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Id.'))),
    legal_name: v.optional(v.pipe(v.string(), v.description('Legal name.'))),
    postcode: v.optional(v.pipe(v.string(), v.description('Postcode.'))),
    region: v.optional(v.pipe(v.string(), v.description('Region.'))),
    region_id: v.optional(v.pipe(v.string(), v.description('Region Id.'))),
    reject_reason: v.pipe(v.string(), v.description('Reject Reason.')),
    rejected_at: v.pipe(v.string(), v.description('Rejected at time.')),
    reseller_id: v.optional(v.pipe(v.string(), v.description('Reseller Id.'))),
    sales_representative_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Sales Representative Id.'),
    ),
    status: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Status.'))),
    street: v.pipe(v.array(v.string()), v.description('Street.')),
    super_user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Company admin customer id.'),
    ),
    telephone: v.optional(v.pipe(v.string(), v.description('Telephone.'))),
    vat_tax_id: v.optional(v.pipe(v.string(), v.description('Vat tax id.'))),
  }),
  v.description('Interface for Company entity.'),
)

export type CompanyDataCompanyInterface = v.InferOutput<typeof CompanyDataCompanyInterfaceSchema>

export const CompanyDataCompanyOrderExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyOrderInterface',
  ),
)

export type CompanyDataCompanyOrderExtensionInterface = v.InferOutput<
  typeof CompanyDataCompanyOrderExtensionInterfaceSchema
>

export const CompanyDataCompanyOrderInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      company_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Company ID.')),
      company_name: v.pipe(v.string(), v.description('Company name.')),
      extension_attributes: CompanyDataCompanyOrderExtensionInterfaceSchema,
      order_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')),
    }),
  ),
  v.description(
    'Order company extension attributes interface. Adds new company attributes to orders.',
  ),
)

export type CompanyDataCompanyOrderInterface = v.InferOutput<
  typeof CompanyDataCompanyOrderInterfaceSchema
>

export const CompanyDataCompanySearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(CompanyDataCompanyInterfaceSchema), v.description('Companies list')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface for company search results'),
)

export type CompanyDataCompanySearchResultsInterface = v.InferOutput<
  typeof CompanyDataCompanySearchResultsInterfaceSchema
>

export const CompanyDataHierarchyExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\HierarchyInterface',
  ),
)

export type CompanyDataHierarchyExtensionInterface = v.InferOutput<
  typeof CompanyDataHierarchyExtensionInterfaceSchema
>

export const CompanyDataHierarchyInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      entity_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Entity ID.')),
      entity_type: v.pipe(v.string(), v.description('Entity type.')),
      extension_attributes: CompanyDataHierarchyExtensionInterfaceSchema,
      structure_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Structure ID.')),
      structure_parent_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Structure parent ID.'),
      ),
    }),
  ),
  v.description('Company hierarchy DTO interface for WebAPI.'),
)

export type CompanyDataHierarchyInterface = v.InferOutput<
  typeof CompanyDataHierarchyInterfaceSchema
>

export const CompanyDataPermissionInterfaceSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Id.'))),
    permission: v.pipe(v.string(), v.description('Permission.')),
    resource_id: v.pipe(v.string(), v.description('Resource id.')),
    role_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Role id.'))),
  }),
  v.description('Permission interface.'),
)

export type CompanyDataPermissionInterface = v.InferOutput<
  typeof CompanyDataPermissionInterfaceSchema
>

export const CompanyDataRoleExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\RoleInterface'),
)

export type CompanyDataRoleExtensionInterface = v.InferOutput<
  typeof CompanyDataRoleExtensionInterfaceSchema
>

export const CompanyDataRoleInterfaceSchema = v.pipe(
  v.object({
    company_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Company id.'))),
    extension_attributes: v.optional(CompanyDataRoleExtensionInterfaceSchema),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Role id.'))),
    permissions: v.pipe(
      v.array(CompanyDataPermissionInterfaceSchema),
      v.description('Permissions.'),
    ),
    role_name: v.optional(v.pipe(v.string(), v.description('Role name.'))),
  }),
  v.description('Role data transfer object interface.'),
)

export type CompanyDataRoleInterface = v.InferOutput<typeof CompanyDataRoleInterfaceSchema>

export const CompanyDataRoleSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(CompanyDataRoleInterfaceSchema), v.description('Roles list.')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface for role search results.'),
)

export type CompanyDataRoleSearchResultsInterface = v.InferOutput<
  typeof CompanyDataRoleSearchResultsInterfaceSchema
>

export const CompanyDataTeamExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\TeamInterface'),
)

export type CompanyDataTeamExtensionInterface = v.InferOutput<
  typeof CompanyDataTeamExtensionInterfaceSchema
>

export const CompanyDataTeamInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      custom_attributes: v.pipe(
        v.array(FrameworkAttributeInterfaceSchema),
        v.description('Custom attributes values.'),
      ),
      description: v.pipe(v.string(), v.description('Description')),
      extension_attributes: CompanyDataTeamExtensionInterfaceSchema,
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID')),
      name: v.pipe(v.string(), v.description('Name')),
    }),
  ),
  v.description('Team interface'),
)

export type CompanyDataTeamInterface = v.InferOutput<typeof CompanyDataTeamInterfaceSchema>

export const CompanyDataTeamSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(CompanyDataTeamInterfaceSchema), v.description('Teams list')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface for company team search results'),
)

export type CompanyDataTeamSearchResultsInterface = v.InferOutput<
  typeof CompanyDataTeamSearchResultsInterfaceSchema
>

export const CustomerDataAddressExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\AddressInterface',
  ),
)

export type CustomerDataAddressExtensionInterface = v.InferOutput<
  typeof CustomerDataAddressExtensionInterfaceSchema
>

export const CustomerDataRegionExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\RegionInterface',
  ),
)

export type CustomerDataRegionExtensionInterface = v.InferOutput<
  typeof CustomerDataRegionExtensionInterfaceSchema
>

export const CustomerDataRegionInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(CustomerDataRegionExtensionInterfaceSchema),
    region: v.pipe(v.string(), v.description('Region')),
    region_code: v.pipe(v.string(), v.description('Region code')),
    region_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Region id')),
  }),
  v.description('Customer address region interface.'),
)

export type CustomerDataRegionInterface = v.InferOutput<typeof CustomerDataRegionInterfaceSchema>

export const CustomerDataAddressInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      city: v.pipe(v.string(), v.description('City name')),
      company: v.pipe(v.string(), v.description('Company')),
      country_id: v.pipe(v.string(), v.description('Country code in ISO_3166-2 format')),
      custom_attributes: v.pipe(
        v.array(FrameworkAttributeInterfaceSchema),
        v.description('Custom attributes values.'),
      ),
      customer_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer ID')),
      default_billing: v.pipe(
        v.boolean(),
        v.description('If this address is default billing address'),
      ),
      default_shipping: v.pipe(
        v.boolean(),
        v.description('If this address is default shipping address.'),
      ),
      extension_attributes: CustomerDataAddressExtensionInterfaceSchema,
      fax: v.pipe(v.string(), v.description('Fax number')),
      firstname: v.pipe(v.string(), v.description('First name')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID')),
      lastname: v.pipe(v.string(), v.description('Last name')),
      middlename: v.pipe(v.string(), v.description('Middle name')),
      postcode: v.pipe(v.string(), v.description('Postcode')),
      prefix: v.pipe(v.string(), v.description('Prefix')),
      region: CustomerDataRegionInterfaceSchema,
      region_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Region ID')),
      street: v.pipe(v.array(v.string()), v.description('Street')),
      suffix: v.pipe(v.string(), v.description('Suffix')),
      telephone: v.pipe(v.string(), v.description('Telephone number')),
      vat_id: v.pipe(v.string(), v.description('Vat id')),
    }),
  ),
  v.description('Customer address interface.'),
)

export type CustomerDataAddressInterface = v.InferOutput<typeof CustomerDataAddressInterfaceSchema>

type CustomerDataOptionInterfaceType = {
  label: string
  options?: CustomerDataOptionInterfaceType[] | undefined
  value?: string | undefined
}

export const CustomerDataOptionInterfaceSchema: v.GenericSchema<CustomerDataOptionInterfaceType> =
  v.pipe(
    v.object({
      label: v.pipe(v.string(), v.description('Option label')),
      options: v.optional(
        v.pipe(
          v.array(v.lazy(() => CustomerDataOptionInterfaceSchema)),
          v.description('Nested options'),
        ),
      ),
      value: v.optional(v.pipe(v.string(), v.description('Option value'))),
    }),
    v.description('Option interface.'),
  )

export type CustomerDataOptionInterface = v.InferOutput<typeof CustomerDataOptionInterfaceSchema>

export const CustomerDataValidationRuleInterfaceSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Validation rule name')),
    value: v.pipe(v.string(), v.description('Validation rule value')),
  }),
  v.description('Validation rule interface.'),
)

export type CustomerDataValidationRuleInterface = v.InferOutput<
  typeof CustomerDataValidationRuleInterfaceSchema
>

export const CustomerDataAttributeMetadataInterfaceSchema = v.pipe(
  v.object({
    attribute_code: v.pipe(v.string(), v.description('Code of the attribute.')),
    backend_type: v.pipe(v.string(), v.description('Backend type.')),
    data_model: v.pipe(v.string(), v.description('Data model for attribute.')),
    frontend_class: v.pipe(
      v.string(),
      v.description('Class which is used to display the attribute on frontend.'),
    ),
    frontend_input: v.pipe(v.string(), v.description('HTML for input element.')),
    frontend_label: v.pipe(
      v.string(),
      v.description('Label which supposed to be displayed on frontend.'),
    ),
    input_filter: v.pipe(v.string(), v.description('Template used for input (e.g. "date")')),
    is_filterable_in_grid: v.optional(
      v.pipe(v.boolean(), v.description('It is filterable in customer grid')),
    ),
    is_searchable_in_grid: v.optional(
      v.pipe(v.boolean(), v.description('It is searchable in customer grid')),
    ),
    is_used_in_grid: v.optional(v.pipe(v.boolean(), v.description('It is used in customer grid'))),
    is_visible_in_grid: v.optional(
      v.pipe(v.boolean(), v.description('It is visible in customer grid')),
    ),
    multiline_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Of lines of the attribute value.'),
    ),
    note: v.pipe(v.string(), v.description('The note attribute for the element.')),
    options: v.pipe(
      v.array(CustomerDataOptionInterfaceSchema),
      v.description('Options of the attribute (key => value pairs for select)'),
    ),
    required: v.pipe(v.boolean(), v.description('Attribute is required.')),
    sort_order: v.pipe(v.pipe(v.number(), v.integer()), v.description('Attributes sort order.')),
    store_label: v.pipe(v.string(), v.description('Label of the store.')),
    system: v.pipe(v.boolean(), v.description('This is a system attribute.')),
    user_defined: v.pipe(
      v.boolean(),
      v.description('Current attribute has been defined by a user.'),
    ),
    validation_rules: v.pipe(
      v.array(CustomerDataValidationRuleInterfaceSchema),
      v.description('Validation rules.'),
    ),
    visible: v.pipe(v.boolean(), v.description('Attribute is visible on frontend.')),
  }),
  v.description('Customer attribute metadata interface.'),
)

export type CustomerDataAttributeMetadataInterface = v.InferOutput<
  typeof CustomerDataAttributeMetadataInterfaceSchema
>

export const CustomerDataCustomerExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      amazon_id: v.string(),
      company_attributes: CompanyDataCompanyCustomerInterfaceSchema,
      is_subscribed: v.boolean(),
      vertex_customer_code: v.string(),
    }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\CustomerInterface',
  ),
)

export type CustomerDataCustomerExtensionInterface = v.InferOutput<
  typeof CustomerDataCustomerExtensionInterfaceSchema
>

export const CustomerDataCustomerInterfaceSchema = v.pipe(
  v.object({
    addresses: v.optional(
      v.pipe(v.array(CustomerDataAddressInterfaceSchema), v.description('Customer addresses.')),
    ),
    confirmation: v.optional(v.pipe(v.string(), v.description('Confirmation'))),
    created_at: v.optional(v.pipe(v.string(), v.description('Created at time'))),
    created_in: v.optional(v.pipe(v.string(), v.description('Created in area'))),
    custom_attributes: v.optional(
      v.pipe(
        v.array(FrameworkAttributeInterfaceSchema),
        v.description('Custom attributes values.'),
      ),
    ),
    default_billing: v.optional(v.pipe(v.string(), v.description('Default billing address id'))),
    default_shipping: v.optional(v.pipe(v.string(), v.description('Default shipping address id'))),
    disable_auto_group_change: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Disable auto group change flag.')),
    ),
    dob: v.optional(v.pipe(v.string(), v.description('Date of birth'))),
    email: v.pipe(v.string(), v.description('Email address')),
    extension_attributes: v.optional(CustomerDataCustomerExtensionInterfaceSchema),
    firstname: v.pipe(v.string(), v.description('First name')),
    gender: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Gender'))),
    group_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Group id'))),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer id'))),
    lastname: v.pipe(v.string(), v.description('Last name')),
    middlename: v.optional(v.pipe(v.string(), v.description('Middle name'))),
    prefix: v.optional(v.pipe(v.string(), v.description('Prefix'))),
    store_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Store id'))),
    suffix: v.optional(v.pipe(v.string(), v.description('Suffix'))),
    taxvat: v.optional(v.pipe(v.string(), v.description('Tax Vat'))),
    updated_at: v.optional(v.pipe(v.string(), v.description('Updated at time'))),
    website_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Website id'))),
  }),
  v.description('Customer interface.'),
)

export type CustomerDataCustomerInterface = v.InferOutput<
  typeof CustomerDataCustomerInterfaceSchema
>

export const CustomerDataCustomerSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(CustomerDataCustomerInterfaceSchema), v.description('Customers list.')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface for customer search results.'),
)

export type CustomerDataCustomerSearchResultsInterface = v.InferOutput<
  typeof CustomerDataCustomerSearchResultsInterfaceSchema
>

export const CustomerDataGroupExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\GroupInterface'),
)

export type CustomerDataGroupExtensionInterface = v.InferOutput<
  typeof CustomerDataGroupExtensionInterfaceSchema
>

export const CustomerDataGroupInterfaceSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('Code')),
    extension_attributes: v.optional(CustomerDataGroupExtensionInterfaceSchema),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Id'))),
    tax_class_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tax class id')),
    tax_class_name: v.optional(v.pipe(v.string(), v.description('Tax class name'))),
  }),
  v.description('Customer group interface.'),
)

export type CustomerDataGroupInterface = v.InferOutput<typeof CustomerDataGroupInterfaceSchema>

export const CustomerDataGroupSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(CustomerDataGroupInterfaceSchema),
      v.description('Customer groups list.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface for customer groups search results.'),
)

export type CustomerDataGroupSearchResultsInterface = v.InferOutput<
  typeof CustomerDataGroupSearchResultsInterfaceSchema
>

export const CustomerDataValidationResultsInterfaceSchema = v.pipe(
  v.object({
    messages: v.pipe(
      v.array(v.string()),
      v.description(
        'Error messages as array in case of validation failure, else return empty array.',
      ),
    ),
    valid: v.pipe(v.boolean(), v.description('If the provided data is valid.')),
  }),
  v.description('Validation results interface.'),
)

export type CustomerDataValidationResultsInterface = v.InferOutput<
  typeof CustomerDataValidationResultsInterfaceSchema
>

export const DirectoryDataCountryInformationExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CountryInformationInterface',
  ),
)

export type DirectoryDataCountryInformationExtensionInterface = v.InferOutput<
  typeof DirectoryDataCountryInformationExtensionInterfaceSchema
>

export const DirectoryDataRegionInformationExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\RegionInformationInterface',
  ),
)

export type DirectoryDataRegionInformationExtensionInterface = v.InferOutput<
  typeof DirectoryDataRegionInformationExtensionInterfaceSchema
>

export const DirectoryDataRegionInformationInterfaceSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('Region code')),
    extension_attributes: v.optional(DirectoryDataRegionInformationExtensionInterfaceSchema),
    id: v.pipe(v.string(), v.description('Region id')),
    name: v.pipe(v.string(), v.description('Region name')),
  }),
  v.description('Region Information interface.'),
)

export type DirectoryDataRegionInformationInterface = v.InferOutput<
  typeof DirectoryDataRegionInformationInterfaceSchema
>

export const DirectoryDataCountryInformationInterfaceSchema = v.pipe(
  v.object({
    available_regions: v.optional(
      v.pipe(
        v.array(DirectoryDataRegionInformationInterfaceSchema),
        v.description('The available regions for the store.'),
      ),
    ),
    extension_attributes: v.optional(DirectoryDataCountryInformationExtensionInterfaceSchema),
    full_name_english: v.pipe(
      v.string(),
      v.description('The country full name (in English) for the store.'),
    ),
    full_name_locale: v.pipe(
      v.string(),
      v.description('The country full name (in store locale) for the store.'),
    ),
    id: v.pipe(v.string(), v.description('The country id for the store.')),
    three_letter_abbreviation: v.pipe(
      v.string(),
      v.description('The country 3 letter abbreviation for the store.'),
    ),
    two_letter_abbreviation: v.pipe(
      v.string(),
      v.description('The country 2 letter abbreviation for the store.'),
    ),
  }),
  v.description('Country Information interface.'),
)

export type DirectoryDataCountryInformationInterface = v.InferOutput<
  typeof DirectoryDataCountryInformationInterfaceSchema
>

export const DirectoryDataCurrencyInformationExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CurrencyInformationInterface',
  ),
)

export type DirectoryDataCurrencyInformationExtensionInterface = v.InferOutput<
  typeof DirectoryDataCurrencyInformationExtensionInterfaceSchema
>

export const DirectoryDataExchangeRateExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\ExchangeRateInterface',
  ),
)

export type DirectoryDataExchangeRateExtensionInterface = v.InferOutput<
  typeof DirectoryDataExchangeRateExtensionInterfaceSchema
>

export const DirectoryDataExchangeRateInterfaceSchema = v.pipe(
  v.object({
    currency_to: v.pipe(
      v.string(),
      v.description('The currency code associated with the exchange rate.'),
    ),
    extension_attributes: v.optional(DirectoryDataExchangeRateExtensionInterfaceSchema),
    rate: v.pipe(
      v.number(),
      v.description("The exchange rate for the associated currency and the store's base currency."),
    ),
  }),
  v.description('Exchange Rate interface.'),
)

export type DirectoryDataExchangeRateInterface = v.InferOutput<
  typeof DirectoryDataExchangeRateInterfaceSchema
>

export const DirectoryDataCurrencyInformationInterfaceSchema = v.pipe(
  v.object({
    available_currency_codes: v.pipe(
      v.array(v.string()),
      v.description('The list of allowed currency codes for the store.'),
    ),
    base_currency_code: v.pipe(v.string(), v.description('The base currency code for the store.')),
    base_currency_symbol: v.pipe(
      v.string(),
      v.description('The currency symbol of the base currency for the store.'),
    ),
    default_display_currency_code: v.pipe(
      v.string(),
      v.description('The default display currency code for the store.'),
    ),
    default_display_currency_symbol: v.pipe(
      v.string(),
      v.description('The currency symbol of the default display currency for the store.'),
    ),
    exchange_rates: v.pipe(
      v.array(DirectoryDataExchangeRateInterfaceSchema),
      v.description('The list of exchange rate information for the store.'),
    ),
    extension_attributes: v.optional(DirectoryDataCurrencyInformationExtensionInterfaceSchema),
  }),
  v.description('Currency Information interface.'),
)

export type DirectoryDataCurrencyInformationInterface = v.InferOutput<
  typeof DirectoryDataCurrencyInformationInterfaceSchema
>

export const EavDataAttributeGroupExtensionInterfaceSchema = v.pipe(
  v.partial(v.object({ attribute_group_code: v.string(), sort_order: v.string() })),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeGroupInterface',
  ),
)

export type EavDataAttributeGroupExtensionInterface = v.InferOutput<
  typeof EavDataAttributeGroupExtensionInterfaceSchema
>

export const EavDataAttributeGroupInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      attribute_group_id: v.pipe(v.string(), v.description('Id')),
      attribute_group_name: v.pipe(v.string(), v.description('Name')),
      attribute_set_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Attribute set id')),
      extension_attributes: EavDataAttributeGroupExtensionInterfaceSchema,
    }),
  ),
  v.description('Interface AttributeGroupInterface'),
)

export type EavDataAttributeGroupInterface = v.InferOutput<
  typeof EavDataAttributeGroupInterfaceSchema
>

export const EavDataAttributeGroupSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(EavDataAttributeGroupInterfaceSchema),
      v.description('Attribute sets list.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface AttributeGroupSearchResultsInterface'),
)

export type EavDataAttributeGroupSearchResultsInterface = v.InferOutput<
  typeof EavDataAttributeGroupSearchResultsInterfaceSchema
>

export const EavDataAttributeSetExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeSetInterface',
  ),
)

export type EavDataAttributeSetExtensionInterface = v.InferOutput<
  typeof EavDataAttributeSetExtensionInterfaceSchema
>

export const EavDataAttributeSetInterfaceSchema = v.pipe(
  v.object({
    attribute_set_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Attribute set ID')),
    ),
    attribute_set_name: v.pipe(v.string(), v.description('Attribute set name')),
    entity_type_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Attribute set entity type id')),
    ),
    extension_attributes: v.optional(EavDataAttributeSetExtensionInterfaceSchema),
    sort_order: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Attribute set sort order index'),
    ),
  }),
  v.description('Interface AttributeSetInterface'),
)

export type EavDataAttributeSetInterface = v.InferOutput<typeof EavDataAttributeSetInterfaceSchema>

export const EavDataAttributeSetSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(EavDataAttributeSetInterfaceSchema),
      v.description('Attribute sets list.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface AttributeSetSearchResultsInterface'),
)

export type EavDataAttributeSetSearchResultsInterface = v.InferOutput<
  typeof EavDataAttributeSetSearchResultsInterfaceSchema
>

export const ErrorParametersItemSchema = v.pipe(
  v.partial(
    v.object({
      fieldName: v.pipe(v.string(), v.description('Missing or invalid field name')),
      fieldValue: v.pipe(v.string(), v.description('Incorrect field value')),
      resources: v.pipe(v.string(), v.description('ACL resource')),
    }),
  ),
  v.description('Error parameters item'),
)

export type ErrorParametersItem = v.InferOutput<typeof ErrorParametersItemSchema>

export const ErrorParametersSchema = v.pipe(
  v.array(ErrorParametersItemSchema),
  v.description('Error parameters list'),
)

export type ErrorParameters = v.InferOutput<typeof ErrorParametersSchema>

export const ErrorErrorsItemSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('Error message')),
      parameters: ErrorParametersSchema,
    }),
  ),
  v.description('Error details'),
)

export type ErrorErrorsItem = v.InferOutput<typeof ErrorErrorsItemSchema>

export const ErrorErrorsSchema = v.pipe(
  v.array(ErrorErrorsItemSchema),
  v.description('Errors list'),
)

export type ErrorErrors = v.InferOutput<typeof ErrorErrorsSchema>

export const ErrorResponseSchema = v.object({
  code: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Error code'))),
  errors: v.optional(ErrorErrorsSchema),
  message: v.pipe(v.string(), v.description('Error message')),
  parameters: v.optional(ErrorParametersSchema),
  trace: v.optional(v.pipe(v.string(), v.description('Stack trace'))),
})

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const FrameworkMetadataObjectInterfaceSchema = v.pipe(
  v.object({ attribute_code: v.pipe(v.string(), v.description('Code of the attribute.')) }),
  v.description('Provides metadata about an attribute.'),
)

export type FrameworkMetadataObjectInterface = v.InferOutput<
  typeof FrameworkMetadataObjectInterfaceSchema
>

export const FrameworkSearchAggregationValueInterfaceSchema = v.pipe(
  v.object({
    metrics: v.pipe(v.array(v.string()), v.description('Metrics')),
    value: v.pipe(v.string(), v.description('Aggregation')),
  }),
  v.description('Interface \\Magento\\Framework\\Api\\Search\\AggregationValueInterface'),
)

export type FrameworkSearchAggregationValueInterface = v.InferOutput<
  typeof FrameworkSearchAggregationValueInterfaceSchema
>

export const FrameworkSearchBucketInterfaceSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Field name')),
    values: v.pipe(
      v.array(FrameworkSearchAggregationValueInterfaceSchema),
      v.description('Field values'),
    ),
  }),
  v.description('Facet Bucket'),
)

export type FrameworkSearchBucketInterface = v.InferOutput<
  typeof FrameworkSearchBucketInterfaceSchema
>

export const FrameworkSearchAggregationInterfaceSchema = v.pipe(
  v.object({
    bucket_names: v.pipe(v.array(v.string()), v.description('Document field names')),
    buckets: v.pipe(
      v.array(FrameworkSearchBucketInterfaceSchema),
      v.description('All Document fields'),
    ),
  }),
  v.description('Faceted data'),
)

export type FrameworkSearchAggregationInterface = v.InferOutput<
  typeof FrameworkSearchAggregationInterfaceSchema
>

export const FrameworkSearchDocumentInterfaceSchema = v.pipe(
  v.object({
    custom_attributes: v.optional(
      v.pipe(
        v.array(FrameworkAttributeInterfaceSchema),
        v.description('Custom attributes values.'),
      ),
    ),
    id: v.pipe(v.number(), v.integer()),
  }),
  v.description('Interface \\Magento\\Framework\\Api\\Search\\DocumentInterface'),
)

export type FrameworkSearchDocumentInterface = v.InferOutput<
  typeof FrameworkSearchDocumentInterfaceSchema
>

export const FrameworkSearchSearchCriteriaInterfaceSchema = v.pipe(
  v.object({
    current_page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page.')),
    ),
    filter_groups: v.pipe(
      v.array(FrameworkSearchFilterGroupSchema),
      v.description('A list of filter groups.'),
    ),
    page_size: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Page size.'))),
    request_name: v.string(),
    sort_orders: v.optional(
      v.pipe(v.array(FrameworkSortOrderSchema), v.description('Sort order.')),
    ),
  }),
  v.description('Interface SearchCriteriaInterface'),
)

export type FrameworkSearchSearchCriteriaInterface = v.InferOutput<
  typeof FrameworkSearchSearchCriteriaInterfaceSchema
>

export const FrameworkSearchSearchResultInterfaceSchema = v.pipe(
  v.object({
    aggregations: FrameworkSearchAggregationInterfaceSchema,
    items: v.array(FrameworkSearchDocumentInterfaceSchema),
    search_criteria: FrameworkSearchSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface SearchResultInterface'),
)

export type FrameworkSearchSearchResultInterface = v.InferOutput<
  typeof FrameworkSearchSearchResultInterfaceSchema
>

export const GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\GiftCardAccount\\Api\\Data\\GiftCardAccountInterface',
  ),
)

export type GiftCardAccountDataGiftCardAccountExtensionInterface = v.InferOutput<
  typeof GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema
>

export const GiftCardAccountDataGiftCardAccountInterfaceSchema = v.pipe(
  v.object({
    base_gift_cards_amount: v.pipe(v.number(), v.description('Cards amount in base currency')),
    base_gift_cards_amount_used: v.pipe(
      v.number(),
      v.description('Cards amount used in base currency'),
    ),
    extension_attributes: v.optional(GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema),
    gift_cards: v.pipe(v.array(v.string()), v.description('Cards codes')),
    gift_cards_amount: v.pipe(v.number(), v.description('Cards amount in quote currency')),
    gift_cards_amount_used: v.pipe(
      v.number(),
      v.description('Cards amount used in quote currency'),
    ),
  }),
  v.description('Gift Card Account data'),
)

export type GiftCardAccountDataGiftCardAccountInterface = v.InferOutput<
  typeof GiftCardAccountDataGiftCardAccountInterfaceSchema
>

export const GiftCardAccountDataGiftCardInterfaceSchema = v.pipe(
  v.object({
    amount: v.pipe(v.number(), v.description('Amount')),
    base_amount: v.pipe(v.number(), v.description('Base Amount')),
    code: v.pipe(v.string(), v.description('Code')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id')),
  }),
  v.description('Gift Card data'),
)

export type GiftCardAccountDataGiftCardInterface = v.InferOutput<
  typeof GiftCardAccountDataGiftCardInterfaceSchema
>

export const GiftMessageDataMessageExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      entity_id: v.string(),
      entity_type: v.string(),
      wrapping_add_printed_card: v.boolean(),
      wrapping_allow_gift_receipt: v.boolean(),
      wrapping_id: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\GiftMessage\\Api\\Data\\MessageInterface',
  ),
)

export type GiftMessageDataMessageExtensionInterface = v.InferOutput<
  typeof GiftMessageDataMessageExtensionInterfaceSchema
>

export const GiftMessageDataMessageInterfaceSchema = v.pipe(
  v.object({
    customer_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer ID. Otherwise, null.')),
    ),
    extension_attributes: v.optional(GiftMessageDataMessageExtensionInterfaceSchema),
    gift_message_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Gift message ID. Otherwise, null.')),
    ),
    message: v.pipe(v.string(), v.description('Message text.')),
    recipient: v.pipe(v.string(), v.description('Recipient name.')),
    sender: v.pipe(v.string(), v.description('Sender name.')),
  }),
  v.description('Interface MessageInterface'),
)

export type GiftMessageDataMessageInterface = v.InferOutput<
  typeof GiftMessageDataMessageInterfaceSchema
>

export const GiftWrappingDataWrappingExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\GiftWrapping\\Api\\Data\\WrappingInterface',
  ),
)

export type GiftWrappingDataWrappingExtensionInterface = v.InferOutput<
  typeof GiftWrappingDataWrappingExtensionInterfaceSchema
>

export const GiftWrappingDataWrappingInterfaceSchema = v.pipe(
  v.object({
    base_currency_code: v.optional(v.string()),
    base_price: v.number(),
    design: v.string(),
    extension_attributes: v.optional(GiftWrappingDataWrappingExtensionInterfaceSchema),
    image_base64_content: v.optional(v.string()),
    image_name: v.optional(v.string()),
    image_url: v.optional(v.pipe(v.string(), v.description('Wrapping image URL.'))),
    status: v.pipe(v.number(), v.integer()),
    website_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
    wrapping_id: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.description('Interface WrappingInterface'),
)

export type GiftWrappingDataWrappingInterface = v.InferOutput<
  typeof GiftWrappingDataWrappingInterfaceSchema
>

export const GiftWrappingDataWrappingSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(GiftWrappingDataWrappingInterfaceSchema), v.description('Items')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface WrappingSearchResultsInterface'),
)

export type GiftWrappingDataWrappingSearchResultsInterface = v.InferOutput<
  typeof GiftWrappingDataWrappingSearchResultsInterfaceSchema
>

export const NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\AttachmentContentInterface',
  ),
)

export type NegotiableQuoteDataAttachmentContentExtensionInterface = v.InferOutput<
  typeof NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema
>

export const NegotiableQuoteDataAttachmentContentInterfaceSchema = v.pipe(
  v.object({
    base64_encoded_data: v.pipe(v.string(), v.description('Media data (base64 encoded content).')),
    extension_attributes: v.optional(NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema),
    name: v.pipe(v.string(), v.description('File name.')),
    type: v.pipe(v.string(), v.description('MIME type.')),
  }),
  v.description('Attachment files content interface.'),
)

export type NegotiableQuoteDataAttachmentContentInterface = v.InferOutput<
  typeof NegotiableQuoteDataAttachmentContentInterfaceSchema
>

export const NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentAttachmentInterface',
  ),
)

export type NegotiableQuoteDataCommentAttachmentExtensionInterface = v.InferOutput<
  typeof NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema
>

export const NegotiableQuoteDataCommentAttachmentInterfaceSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Attachment ID.')),
    comment_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Comment ID.')),
    extension_attributes: v.optional(NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema),
    file_name: v.pipe(v.string(), v.description('File name.')),
    file_path: v.pipe(v.string(), v.description('File path.')),
    file_type: v.pipe(v.string(), v.description('File type.')),
  }),
  v.description('Interface for quote comment attachment.'),
)

export type NegotiableQuoteDataCommentAttachmentInterface = v.InferOutput<
  typeof NegotiableQuoteDataCommentAttachmentInterfaceSchema
>

export const NegotiableQuoteDataCommentExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentInterface',
  ),
)

export type NegotiableQuoteDataCommentExtensionInterface = v.InferOutput<
  typeof NegotiableQuoteDataCommentExtensionInterfaceSchema
>

export const NegotiableQuoteDataCommentInterfaceSchema = v.pipe(
  v.object({
    attachments: v.pipe(
      v.array(NegotiableQuoteDataCommentAttachmentInterfaceSchema),
      v.description('Existing attachments.'),
    ),
    comment: v.pipe(v.string(), v.description('Comment.')),
    created_at: v.pipe(v.string(), v.description('Comment created at.')),
    creator_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Comment creator ID.')),
    creator_type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The comment creator type.'),
    ),
    entity_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Comment ID.')),
    extension_attributes: v.optional(NegotiableQuoteDataCommentExtensionInterfaceSchema),
    is_decline: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Is quote was declined by seller.'),
    ),
    is_draft: v.pipe(v.pipe(v.number(), v.integer()), v.description('Is quote draft flag.')),
    parent_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Negotiable quote ID, that this comment belongs to.'),
    ),
  }),
  v.description('Interface CommentInterface'),
)

export type NegotiableQuoteDataCommentInterface = v.InferOutput<
  typeof NegotiableQuoteDataCommentInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteInterface',
  ),
)

export type NegotiableQuoteDataNegotiableQuoteExtensionInterface = v.InferOutput<
  typeof NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteInterfaceSchema = v.pipe(
  v.object({
    applied_rule_ids: v.pipe(v.string(), v.description('Quote rules.')),
    base_negotiated_total_price: v.optional(
      v.pipe(v.number(), v.description('Quote negotiated total price in base currency.')),
    ),
    base_original_total_price: v.optional(
      v.pipe(v.number(), v.description('Quote original total price in base currency.')),
    ),
    creator_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Quote creator id.')),
    creator_type: v.pipe(v.pipe(v.number(), v.integer()), v.description('Quote creator type.')),
    deleted_sku: v.pipe(v.string(), v.description('Deleted products sku.')),
    email_notification_status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Email notification status.'),
    ),
    expiration_period: v.pipe(v.string(), v.description('Expiration period.')),
    extension_attributes: v.optional(NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema),
    has_unconfirmed_changes: v.pipe(v.boolean(), v.description('Has unconfirmed changes.')),
    is_address_draft: v.pipe(v.boolean(), v.description('Is address draft.')),
    is_customer_price_changed: v.pipe(v.boolean(), v.description('Customer price changes.')),
    is_regular_quote: v.pipe(v.boolean(), v.description('Is regular quote.')),
    is_shipping_tax_changed: v.pipe(v.boolean(), v.description('Shipping tax changes.')),
    negotiated_price_type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Negotiated price type.'),
    ),
    negotiated_price_value: v.pipe(v.number(), v.description('Negotiated price value.')),
    negotiated_total_price: v.optional(
      v.pipe(v.number(), v.description('Quote negotiated total price.')),
    ),
    notifications: v.pipe(v.pipe(v.number(), v.integer()), v.description('Quote notifications.')),
    original_total_price: v.optional(
      v.pipe(v.number(), v.description('Quote original total price.')),
    ),
    quote_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Negotiable quote ID.')),
    quote_name: v.pipe(v.string(), v.description('Negotiable quote name.')),
    shipping_price: v.pipe(v.number(), v.description('Proposed shipping price.')),
    status: v.pipe(v.string(), v.description('Negotiable quote status.')),
  }),
  v.description('Interface NegotiableQuoteInterface'),
)

export type NegotiableQuoteDataNegotiableQuoteInterface = v.InferOutput<
  typeof NegotiableQuoteDataNegotiableQuoteInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemInterface',
  ),
)

export type NegotiableQuoteDataNegotiableQuoteItemExtensionInterface = v.InferOutput<
  typeof NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(
      NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema,
    ),
    item_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Quote item id')),
    original_discount_amount: v.pipe(
      v.number(),
      v.description('Quote item original discount amount'),
    ),
    original_price: v.pipe(v.number(), v.description('Quote item original price')),
    original_tax_amount: v.pipe(v.number(), v.description('Quote item original tax amount')),
  }),
  v.description('Interface CompanyQuoteConfigInterface'),
)

export type NegotiableQuoteDataNegotiableQuoteItemInterface = v.InferOutput<
  typeof NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema
>

export const PaymentDataPaymentAdditionalInfoInterfaceSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Object key')),
    value: v.pipe(v.string(), v.description('Object value')),
  }),
  v.description('Payment additional info interface.'),
)

export type PaymentDataPaymentAdditionalInfoInterface = v.InferOutput<
  typeof PaymentDataPaymentAdditionalInfoInterfaceSchema
>

export const QuoteDataShippingAssignmentExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingAssignmentInterface',
  ),
)

export type QuoteDataShippingAssignmentExtensionInterface = v.InferOutput<
  typeof QuoteDataShippingAssignmentExtensionInterfaceSchema
>

export const QuoteDataCartItemExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({ negotiable_quote_item: NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema }),
  ),
  v.description('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartItemInterface'),
)

export type QuoteDataCartItemExtensionInterface = v.InferOutput<
  typeof QuoteDataCartItemExtensionInterfaceSchema
>

export const QuoteDataProductOptionExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      bundle_options: v.array(BundleDataBundleOptionInterfaceSchema),
      configurable_item_options: v.array(
        ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema,
      ),
      custom_options: v.array(CatalogDataCustomOptionInterfaceSchema),
      downloadable_option: DownloadableDataDownloadableOptionInterfaceSchema,
      giftcard_item_option: GiftCardDataGiftCardOptionInterfaceSchema,
    }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ProductOptionInterface',
  ),
)

export type QuoteDataProductOptionExtensionInterface = v.InferOutput<
  typeof QuoteDataProductOptionExtensionInterfaceSchema
>

export const QuoteDataProductOptionInterfaceSchema = v.pipe(
  v.partial(v.object({ extension_attributes: QuoteDataProductOptionExtensionInterfaceSchema })),
  v.description('Product option interface'),
)

export type QuoteDataProductOptionInterface = v.InferOutput<
  typeof QuoteDataProductOptionInterfaceSchema
>

export const QuoteDataCartItemInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(QuoteDataCartItemExtensionInterfaceSchema),
    item_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Item ID. Otherwise, null.')),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Product name. Otherwise, null.'))),
    price: v.optional(v.pipe(v.number(), v.description('Product price. Otherwise, null.'))),
    product_option: v.optional(QuoteDataProductOptionInterfaceSchema),
    product_type: v.optional(v.pipe(v.string(), v.description('Product type. Otherwise, null.'))),
    qty: v.pipe(v.number(), v.description('Product quantity.')),
    quote_id: v.pipe(v.string(), v.description('Quote id.')),
    sku: v.optional(v.pipe(v.string(), v.description('Product SKU. Otherwise, null.'))),
  }),
  v.description('Interface CartItemInterface'),
)

export type QuoteDataCartItemInterface = v.InferOutput<typeof QuoteDataCartItemInterfaceSchema>

export const QuoteDataShippingExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingInterface'),
)

export type QuoteDataShippingExtensionInterface = v.InferOutput<
  typeof QuoteDataShippingExtensionInterfaceSchema
>

export const QuoteDataShippingInterfaceSchema = v.pipe(
  v.object({
    address: QuoteDataAddressInterfaceSchema,
    extension_attributes: v.optional(QuoteDataShippingExtensionInterfaceSchema),
    method: v.pipe(v.string(), v.description('Shipping method')),
  }),
  v.description('Interface ShippingInterface'),
)

export type QuoteDataShippingInterface = v.InferOutput<typeof QuoteDataShippingInterfaceSchema>

export const QuoteDataShippingAssignmentInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(QuoteDataShippingAssignmentExtensionInterfaceSchema),
    items: v.array(QuoteDataCartItemInterfaceSchema),
    shipping: QuoteDataShippingInterfaceSchema,
  }),
  v.description('Interface ShippingAssignmentInterface'),
)

export type QuoteDataShippingAssignmentInterface = v.InferOutput<
  typeof QuoteDataShippingAssignmentInterfaceSchema
>

export const QuoteDataCartExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      amazon_order_reference_id: v.string(),
      negotiable_quote: NegotiableQuoteDataNegotiableQuoteInterfaceSchema,
      shipping_assignments: v.array(QuoteDataShippingAssignmentInterfaceSchema),
    }),
  ),
  v.description('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartInterface'),
)

export type QuoteDataCartExtensionInterface = v.InferOutput<
  typeof QuoteDataCartExtensionInterfaceSchema
>

export const QuoteDataCurrencyExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CurrencyInterface'),
)

export type QuoteDataCurrencyExtensionInterface = v.InferOutput<
  typeof QuoteDataCurrencyExtensionInterfaceSchema
>

export const QuoteDataCurrencyInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      base_currency_code: v.pipe(v.string(), v.description('Base currency code')),
      base_to_global_rate: v.pipe(
        v.number(),
        v.description('Base currency to global currency rate'),
      ),
      base_to_quote_rate: v.pipe(v.number(), v.description('Base currency to quote currency rate')),
      extension_attributes: QuoteDataCurrencyExtensionInterfaceSchema,
      global_currency_code: v.pipe(v.string(), v.description('Global currency code')),
      quote_currency_code: v.pipe(v.string(), v.description('Quote currency code')),
      store_currency_code: v.pipe(v.string(), v.description('Store currency code')),
      store_to_base_rate: v.pipe(v.number(), v.description('Store currency to base currency rate')),
      store_to_quote_rate: v.pipe(
        v.number(),
        v.description('Store currency to quote currency rate'),
      ),
    }),
  ),
  v.description('Interface CurrencyInterface'),
)

export type QuoteDataCurrencyInterface = v.InferOutput<typeof QuoteDataCurrencyInterfaceSchema>

export const QuoteDataCartInterfaceSchema = v.pipe(
  v.object({
    billing_address: v.optional(QuoteDataAddressInterfaceSchema),
    converted_at: v.optional(
      v.pipe(v.string(), v.description('Cart conversion date and time. Otherwise, null.')),
    ),
    created_at: v.optional(
      v.pipe(v.string(), v.description('Cart creation date and time. Otherwise, null.')),
    ),
    currency: v.optional(QuoteDataCurrencyInterfaceSchema),
    customer: CustomerDataCustomerInterfaceSchema,
    customer_is_guest: v.optional(
      v.pipe(v.boolean(), v.description('For guest customers, false for logged in customers')),
    ),
    customer_note: v.optional(v.pipe(v.string(), v.description('Notice text'))),
    customer_note_notify: v.optional(
      v.pipe(v.boolean(), v.description('Customer notification flag')),
    ),
    customer_tax_class_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer tax class ID.')),
    ),
    extension_attributes: v.optional(QuoteDataCartExtensionInterfaceSchema),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Cart/quote ID.')),
    is_active: v.optional(
      v.pipe(v.boolean(), v.description('Active status flag value. Otherwise, null.')),
    ),
    is_virtual: v.optional(
      v.pipe(v.boolean(), v.description('Virtual flag value. Otherwise, null.')),
    ),
    items: v.optional(
      v.pipe(
        v.array(QuoteDataCartItemInterfaceSchema),
        v.description('Array of items. Otherwise, null.'),
      ),
    ),
    items_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of different items or products in the cart. Otherwise, null.'),
      ),
    ),
    items_qty: v.optional(
      v.pipe(v.number(), v.description('Total quantity of all cart items. Otherwise, null.')),
    ),
    orig_order_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Original order ID. Otherwise, null.')),
    ),
    reserved_order_id: v.optional(
      v.pipe(v.string(), v.description('Reserved order ID. Otherwise, null.')),
    ),
    store_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Store identifier')),
    updated_at: v.optional(
      v.pipe(v.string(), v.description('Cart last update date and time. Otherwise, null.')),
    ),
  }),
  v.description('Interface CartInterface'),
)

export type QuoteDataCartInterface = v.InferOutput<typeof QuoteDataCartInterfaceSchema>

export const QuoteDataCartSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(QuoteDataCartInterfaceSchema), v.description('Carts list.')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface CartSearchResultsInterface'),
)

export type QuoteDataCartSearchResultsInterface = v.InferOutput<
  typeof QuoteDataCartSearchResultsInterfaceSchema
>

export const QuoteDataPaymentExtensionInterfaceSchema = v.pipe(
  v.partial(v.object({ agreement_ids: v.array(v.string()) })),
  v.description('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\PaymentInterface'),
)

export type QuoteDataPaymentExtensionInterface = v.InferOutput<
  typeof QuoteDataPaymentExtensionInterfaceSchema
>

export const QuoteDataPaymentInterfaceSchema = v.pipe(
  v.object({
    additional_data: v.optional(
      v.pipe(v.array(v.string()), v.description('Payment additional details')),
    ),
    extension_attributes: v.optional(QuoteDataPaymentExtensionInterfaceSchema),
    method: v.pipe(v.string(), v.description('Payment method code')),
    po_number: v.optional(v.pipe(v.string(), v.description('Purchase order number'))),
  }),
  v.description('Interface PaymentInterface'),
)

export type QuoteDataPaymentInterface = v.InferOutput<typeof QuoteDataPaymentInterfaceSchema>

export const QuoteDataShippingMethodExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingMethodInterface',
  ),
)

export type QuoteDataShippingMethodExtensionInterface = v.InferOutput<
  typeof QuoteDataShippingMethodExtensionInterfaceSchema
>

export const QuoteDataShippingMethodInterfaceSchema = v.pipe(
  v.object({
    amount: v.pipe(v.number(), v.description('Shipping amount in store currency.')),
    available: v.pipe(
      v.boolean(),
      v.description('The value of the availability flag for the current shipping method.'),
    ),
    base_amount: v.pipe(v.number(), v.description('Shipping amount in base currency.')),
    carrier_code: v.pipe(v.string(), v.description('Shipping carrier code.')),
    carrier_title: v.optional(
      v.pipe(v.string(), v.description('Shipping carrier title. Otherwise, null.')),
    ),
    error_message: v.pipe(v.string(), v.description('Shipping Error message.')),
    extension_attributes: v.optional(QuoteDataShippingMethodExtensionInterfaceSchema),
    method_code: v.pipe(v.string(), v.description('Shipping method code.')),
    method_title: v.optional(
      v.pipe(v.string(), v.description('Shipping method title. Otherwise, null.')),
    ),
    price_excl_tax: v.pipe(v.number(), v.description('Shipping price excl tax.')),
    price_incl_tax: v.pipe(v.number(), v.description('Shipping price incl tax.')),
  }),
  v.description('Interface ShippingMethodInterface'),
)

export type QuoteDataShippingMethodInterface = v.InferOutput<
  typeof QuoteDataShippingMethodInterfaceSchema
>

export const QuoteDataTotalsAdditionalDataExtensionInterfaceSchema = v.pipe(
  v.partial(v.object({ gift_messages: v.array(GiftMessageDataMessageInterfaceSchema) })),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsAdditionalDataInterface',
  ),
)

export type QuoteDataTotalsAdditionalDataExtensionInterface = v.InferOutput<
  typeof QuoteDataTotalsAdditionalDataExtensionInterfaceSchema
>

export const QuoteDataTotalsAdditionalDataInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      custom_attributes: v.pipe(
        v.array(FrameworkAttributeInterfaceSchema),
        v.description('Custom attributes values.'),
      ),
      extension_attributes: QuoteDataTotalsAdditionalDataExtensionInterfaceSchema,
    }),
  ),
  v.description('Additional data for totals collection.'),
)

export type QuoteDataTotalsAdditionalDataInterface = v.InferOutput<
  typeof QuoteDataTotalsAdditionalDataInterfaceSchema
>

export const RequisitionListDataRequisitionListExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListInterface',
  ),
)

export type RequisitionListDataRequisitionListExtensionInterface = v.InferOutput<
  typeof RequisitionListDataRequisitionListExtensionInterfaceSchema
>

export const RequisitionListDataRequisitionListItemExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListItemInterface',
  ),
)

export type RequisitionListDataRequisitionListItemExtensionInterface = v.InferOutput<
  typeof RequisitionListDataRequisitionListItemExtensionInterfaceSchema
>

export const RequisitionListDataRequisitionListItemInterfaceSchema = v.pipe(
  v.object({
    added_at: v.pipe(v.string(), v.description('Added_at value.')),
    extension_attributes: v.optional(
      RequisitionListDataRequisitionListItemExtensionInterfaceSchema,
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Requisition List ID.')),
    options: v.pipe(v.array(v.string()), v.description('Requisition list item options.')),
    qty: v.pipe(v.number(), v.description('Product Qty.')),
    requisition_list_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Requisition List ID.'),
    ),
    sku: v.pipe(v.string(), v.description('Product SKU.')),
    store_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Store ID.')),
  }),
  v.description('Interface RequisitionListItemInterface'),
)

export type RequisitionListDataRequisitionListItemInterface = v.InferOutput<
  typeof RequisitionListDataRequisitionListItemInterfaceSchema
>

export const RequisitionListDataRequisitionListInterfaceSchema = v.pipe(
  v.object({
    customer_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer ID')),
    description: v.pipe(v.string(), v.description('Requisition List Description')),
    extension_attributes: v.optional(RequisitionListDataRequisitionListExtensionInterfaceSchema),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Requisition List ID')),
    items: v.pipe(
      v.array(RequisitionListDataRequisitionListItemInterfaceSchema),
      v.description('Requisition List Items'),
    ),
    name: v.pipe(v.string(), v.description('Requisition List Name')),
    updated_at: v.pipe(v.string(), v.description('Requisition List Update Time')),
  }),
  v.description('Interface RequisitionListInterface'),
)

export type RequisitionListDataRequisitionListInterface = v.InferOutput<
  typeof RequisitionListDataRequisitionListInterfaceSchema
>

export const RmaDataCommentExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\CommentInterface'),
)

export type RmaDataCommentExtensionInterface = v.InferOutput<
  typeof RmaDataCommentExtensionInterfaceSchema
>

export const RmaDataCommentInterfaceSchema = v.pipe(
  v.object({
    admin: v.pipe(v.boolean(), v.description('Is_admin')),
    comment: v.pipe(v.string(), v.description('Comment')),
    created_at: v.pipe(v.string(), v.description('Created_at')),
    custom_attributes: v.optional(
      v.pipe(
        v.array(FrameworkAttributeInterfaceSchema),
        v.description('Custom attributes values.'),
      ),
    ),
    customer_notified: v.pipe(v.boolean(), v.description('Is_customer_notified')),
    entity_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Entity_id')),
    extension_attributes: v.optional(RmaDataCommentExtensionInterfaceSchema),
    rma_entity_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Rma Id')),
    status: v.pipe(v.string(), v.description('Status')),
    visible_on_front: v.pipe(v.boolean(), v.description('Is_visible_on_front')),
  }),
  v.description('Interface CommentInterface'),
)

export type RmaDataCommentInterface = v.InferOutput<typeof RmaDataCommentInterfaceSchema>

export const RmaDataCommentSearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(RmaDataCommentInterfaceSchema), v.description('Rma Status History list')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface CommentSearchResultInterface'),
)

export type RmaDataCommentSearchResultInterface = v.InferOutput<
  typeof RmaDataCommentSearchResultInterfaceSchema
>

export const RmaDataItemExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\ItemInterface'),
)

export type RmaDataItemExtensionInterface = v.InferOutput<
  typeof RmaDataItemExtensionInterfaceSchema
>

export const RmaDataItemInterfaceSchema = v.pipe(
  v.object({
    condition: v.pipe(v.string(), v.description('Condition')),
    entity_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id')),
    extension_attributes: v.optional(RmaDataItemExtensionInterfaceSchema),
    order_item_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order_item_id')),
    qty_approved: v.pipe(v.pipe(v.number(), v.integer()), v.description('Qty_approved')),
    qty_authorized: v.pipe(v.pipe(v.number(), v.integer()), v.description('Qty_authorized')),
    qty_requested: v.pipe(v.pipe(v.number(), v.integer()), v.description('Qty_requested')),
    qty_returned: v.pipe(v.pipe(v.number(), v.integer()), v.description('Qty_returned')),
    reason: v.pipe(v.string(), v.description('Reason')),
    resolution: v.pipe(v.string(), v.description('Resolution')),
    rma_entity_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('RMA id')),
    status: v.pipe(v.string(), v.description('Status')),
  }),
  v.description('Interface CategoryInterface'),
)

export type RmaDataItemInterface = v.InferOutput<typeof RmaDataItemInterfaceSchema>

export const RmaDataRmaExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\RmaInterface'),
)

export type RmaDataRmaExtensionInterface = v.InferOutput<typeof RmaDataRmaExtensionInterfaceSchema>

export const RmaDataTrackExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\TrackInterface'),
)

export type RmaDataTrackExtensionInterface = v.InferOutput<
  typeof RmaDataTrackExtensionInterfaceSchema
>

export const RmaDataTrackInterfaceSchema = v.pipe(
  v.object({
    carrier_code: v.pipe(v.string(), v.description('Carrier code')),
    carrier_title: v.pipe(v.string(), v.description('Carrier title')),
    entity_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Entity id')),
    extension_attributes: v.optional(RmaDataTrackExtensionInterfaceSchema),
    rma_entity_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Rma entity id')),
    track_number: v.pipe(v.string(), v.description('Track number')),
  }),
  v.description('Interface TrackInterface'),
)

export type RmaDataTrackInterface = v.InferOutput<typeof RmaDataTrackInterfaceSchema>

export const RmaDataRmaInterfaceSchema = v.pipe(
  v.object({
    comments: v.pipe(v.array(RmaDataCommentInterfaceSchema), v.description('Comments list')),
    custom_attributes: v.optional(
      v.pipe(
        v.array(FrameworkAttributeInterfaceSchema),
        v.description('Custom attributes values.'),
      ),
    ),
    customer_custom_email: v.pipe(v.string(), v.description('Customer_custom_email')),
    customer_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer_id')),
    date_requested: v.pipe(v.string(), v.description('Date_requested')),
    entity_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Entity_id')),
    extension_attributes: v.optional(RmaDataRmaExtensionInterfaceSchema),
    increment_id: v.pipe(v.string(), v.description('Entity_id')),
    items: v.pipe(v.array(RmaDataItemInterfaceSchema), v.description('Items')),
    order_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order_id')),
    order_increment_id: v.pipe(v.string(), v.description('Order_increment_id')),
    status: v.pipe(v.string(), v.description('Status')),
    store_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Store_id')),
    tracks: v.pipe(v.array(RmaDataTrackInterfaceSchema), v.description('Tracks list')),
  }),
  v.description('Interface RmaInterface'),
)

export type RmaDataRmaInterface = v.InferOutput<typeof RmaDataRmaInterfaceSchema>

export const RmaDataRmaSearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(RmaDataRmaInterfaceSchema), v.description('Rma list')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface RmaSearchResultInterface'),
)

export type RmaDataRmaSearchResultInterface = v.InferOutput<
  typeof RmaDataRmaSearchResultInterfaceSchema
>

export const RmaDataTrackSearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(RmaDataTrackInterfaceSchema), v.description('Rma list')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface TrackSearchResultInterface'),
)

export type RmaDataTrackSearchResultInterface = v.InferOutput<
  typeof RmaDataTrackSearchResultInterfaceSchema
>

export const SalesDataCreditmemoCommentCreationExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentCreationInterface',
  ),
)

export type SalesDataCreditmemoCommentCreationExtensionInterface = v.InferOutput<
  typeof SalesDataCreditmemoCommentCreationExtensionInterfaceSchema
>

export const SalesDataCreditmemoCommentCreationInterfaceSchema = v.pipe(
  v.object({
    comment: v.pipe(v.string(), v.description('Comment.')),
    extension_attributes: v.optional(SalesDataCreditmemoCommentCreationExtensionInterfaceSchema),
    is_visible_on_front: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Is-visible-on-storefront flag value.'),
    ),
  }),
  v.description('Interface CreditmemoCommentCreationInterface'),
)

export type SalesDataCreditmemoCommentCreationInterface = v.InferOutput<
  typeof SalesDataCreditmemoCommentCreationInterfaceSchema
>

export const SalesDataCreditmemoCommentExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentInterface',
  ),
)

export type SalesDataCreditmemoCommentExtensionInterface = v.InferOutput<
  typeof SalesDataCreditmemoCommentExtensionInterfaceSchema
>

export const SalesDataCreditmemoCommentInterfaceSchema = v.pipe(
  v.object({
    comment: v.pipe(v.string(), v.description('Comment.')),
    created_at: v.optional(v.pipe(v.string(), v.description('Created-at timestamp.'))),
    entity_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Credit memo ID.')),
    ),
    extension_attributes: v.optional(SalesDataCreditmemoCommentExtensionInterfaceSchema),
    is_customer_notified: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Is-customer-notified flag value.'),
    ),
    is_visible_on_front: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Is-visible-on-storefront flag value.'),
    ),
    parent_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Parent ID.')),
  }),
  v.description(
    'Credit memo comment interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo usually includes comments that detail why the credit memo amount was credited to the customer.',
  ),
)

export type SalesDataCreditmemoCommentInterface = v.InferOutput<
  typeof SalesDataCreditmemoCommentInterfaceSchema
>

export const SalesDataCreditmemoCommentSearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(SalesDataCreditmemoCommentInterfaceSchema),
      v.description('Array of collection items.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(
    'Credit memo comment search result interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo usually includes comments that detail why the credit memo amount was credited to the customer.',
  ),
)

export type SalesDataCreditmemoCommentSearchResultInterface = v.InferOutput<
  typeof SalesDataCreditmemoCommentSearchResultInterfaceSchema
>

export const SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema = v.pipe(
  v.partial(v.object({ return_to_stock_items: v.array(v.pipe(v.number(), v.integer())) })),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCreationArgumentsInterface',
  ),
)

export type SalesDataCreditmemoCreationArgumentsExtensionInterface = v.InferOutput<
  typeof SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataCreditmemoCreationArgumentsInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      adjustment_negative: v.pipe(v.number(), v.description('Credit memo negative adjustment.')),
      adjustment_positive: v.pipe(v.number(), v.description('Credit memo positive adjustment.')),
      extension_attributes: SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema,
      shipping_amount: v.pipe(v.number(), v.description('Credit memo shipping amount.')),
    }),
  ),
  v.description('Interface CreditmemoCreationArgumentsInterface'),
)

export type SalesDataCreditmemoCreationArgumentsInterface = v.InferOutput<
  typeof SalesDataCreditmemoCreationArgumentsInterfaceSchema
>

export const SalesDataCreditmemoExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      base_customer_balance_amount: v.number(),
      base_gift_cards_amount: v.number(),
      customer_balance_amount: v.number(),
      gift_cards_amount: v.number(),
      gw_base_price: v.string(),
      gw_base_tax_amount: v.string(),
      gw_card_base_price: v.string(),
      gw_card_base_tax_amount: v.string(),
      gw_card_price: v.string(),
      gw_card_tax_amount: v.string(),
      gw_items_base_price: v.string(),
      gw_items_base_tax_amount: v.string(),
      gw_items_price: v.string(),
      gw_items_tax_amount: v.string(),
      gw_price: v.string(),
      gw_tax_amount: v.string(),
    }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoInterface',
  ),
)

export type SalesDataCreditmemoExtensionInterface = v.InferOutput<
  typeof SalesDataCreditmemoExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      invoice_text_codes: v.array(v.string()),
      tax_codes: v.array(v.string()),
      vertex_tax_codes: v.array(v.string()),
    }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemInterface',
  ),
)

export type SalesDataCreditmemoItemExtensionInterface = v.InferOutput<
  typeof SalesDataCreditmemoItemExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemInterfaceSchema = v.pipe(
  v.object({
    additional_data: v.optional(v.pipe(v.string(), v.description('Additional data.'))),
    base_cost: v.pipe(v.number(), v.description('The base cost for a credit memo item.')),
    base_discount_amount: v.optional(
      v.pipe(v.number(), v.description('The base discount amount for a credit memo item.')),
    ),
    base_discount_tax_compensation_amount: v.optional(
      v.pipe(
        v.number(),
        v.description('The base discount tax compensation amount for a credit memo item.'),
      ),
    ),
    base_price: v.pipe(v.number(), v.description('The base price for a credit memo item.')),
    base_price_incl_tax: v.optional(v.pipe(v.number(), v.description('Base price including tax.'))),
    base_row_total: v.optional(v.pipe(v.number(), v.description('Base row total.'))),
    base_row_total_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Base row total including tax.')),
    ),
    base_tax_amount: v.optional(v.pipe(v.number(), v.description('Base tax amount.'))),
    base_weee_tax_applied_amount: v.optional(
      v.pipe(v.number(), v.description('Base WEEE tax applied amount.')),
    ),
    base_weee_tax_applied_row_amnt: v.optional(
      v.pipe(v.number(), v.description('Base WEEE tax applied row amount.')),
    ),
    base_weee_tax_disposition: v.optional(
      v.pipe(v.number(), v.description('Base WEEE tax disposition.')),
    ),
    base_weee_tax_row_disposition: v.optional(
      v.pipe(v.number(), v.description('Base WEEE tax row disposition.')),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Description.'))),
    discount_amount: v.optional(v.pipe(v.number(), v.description('Discount amount.'))),
    discount_tax_compensation_amount: v.optional(
      v.pipe(v.number(), v.description('Discount tax compensation amount.')),
    ),
    entity_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Credit memo item ID.')),
    extension_attributes: v.optional(SalesDataCreditmemoItemExtensionInterfaceSchema),
    name: v.optional(v.pipe(v.string(), v.description('Name.'))),
    order_item_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order item ID.')),
    parent_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Parent ID.'))),
    price: v.optional(v.pipe(v.number(), v.description('Price.'))),
    price_incl_tax: v.optional(v.pipe(v.number(), v.description('Price including tax.'))),
    product_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Product ID.'))),
    qty: v.pipe(v.number(), v.description('Quantity.')),
    row_total: v.optional(v.pipe(v.number(), v.description('Row total.'))),
    row_total_incl_tax: v.optional(v.pipe(v.number(), v.description('Row total including tax.'))),
    sku: v.optional(v.pipe(v.string(), v.description('SKU.'))),
    tax_amount: v.optional(v.pipe(v.number(), v.description('Tax amount.'))),
    weee_tax_applied: v.optional(v.pipe(v.string(), v.description('WEEE tax applied.'))),
    weee_tax_applied_amount: v.optional(
      v.pipe(v.number(), v.description('WEEE tax applied amount.')),
    ),
    weee_tax_applied_row_amount: v.optional(
      v.pipe(v.number(), v.description('WEEE tax applied row amount.')),
    ),
    weee_tax_disposition: v.optional(v.pipe(v.number(), v.description('WEEE tax disposition.'))),
    weee_tax_row_disposition: v.optional(
      v.pipe(v.number(), v.description('WEEE tax row disposition.')),
    ),
  }),
  v.description(
    'Credit memo item interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo item is an invoiced item for which a merchant creates a credit memo.',
  ),
)

export type SalesDataCreditmemoItemInterface = v.InferOutput<
  typeof SalesDataCreditmemoItemInterfaceSchema
>

export const SalesDataCreditmemoInterfaceSchema = v.pipe(
  v.object({
    adjustment: v.optional(v.pipe(v.number(), v.description('Credit memo adjustment.'))),
    adjustment_negative: v.optional(
      v.pipe(v.number(), v.description('Credit memo negative adjustment.')),
    ),
    adjustment_positive: v.optional(
      v.pipe(v.number(), v.description('Credit memo positive adjustment.')),
    ),
    base_adjustment: v.optional(v.pipe(v.number(), v.description('Credit memo base adjustment.'))),
    base_adjustment_negative: v.optional(
      v.pipe(v.number(), v.description('Credit memo negative base adjustment.')),
    ),
    base_adjustment_positive: v.optional(
      v.pipe(v.number(), v.description('Credit memo positive base adjustment.')),
    ),
    base_currency_code: v.optional(
      v.pipe(v.string(), v.description('Credit memo base currency code.')),
    ),
    base_discount_amount: v.optional(
      v.pipe(v.number(), v.description('Credit memo base discount amount.')),
    ),
    base_discount_tax_compensation_amount: v.optional(
      v.pipe(v.number(), v.description('Credit memo base discount tax compensation amount.')),
    ),
    base_grand_total: v.optional(
      v.pipe(v.number(), v.description('Credit memo base grand total.')),
    ),
    base_shipping_amount: v.optional(
      v.pipe(v.number(), v.description('Credit memo base shipping amount.')),
    ),
    base_shipping_discount_tax_compensation_amnt: v.optional(
      v.pipe(
        v.number(),
        v.description('Credit memo base shipping discount tax compensation amount.'),
      ),
    ),
    base_shipping_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Credit memo base shipping including tax.')),
    ),
    base_shipping_tax_amount: v.optional(
      v.pipe(v.number(), v.description('Credit memo base shipping tax amount.')),
    ),
    base_subtotal: v.optional(v.pipe(v.number(), v.description('Credit memo base subtotal.'))),
    base_subtotal_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Credit memo base subtotal including tax.')),
    ),
    base_tax_amount: v.optional(v.pipe(v.number(), v.description('Credit memo base tax amount.'))),
    base_to_global_rate: v.optional(
      v.pipe(v.number(), v.description('Credit memo base-to-global rate.')),
    ),
    base_to_order_rate: v.optional(
      v.pipe(v.number(), v.description('Credit memo base-to-order rate.')),
    ),
    billing_address_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Credit memo billing address ID.')),
    ),
    comments: v.optional(
      v.pipe(
        v.array(SalesDataCreditmemoCommentInterfaceSchema),
        v.description('Array of any credit memo comments. Otherwise, null.'),
      ),
    ),
    created_at: v.optional(v.pipe(v.string(), v.description('Credit memo created-at timestamp.'))),
    creditmemo_status: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Credit memo status.')),
    ),
    discount_amount: v.optional(v.pipe(v.number(), v.description('Credit memo discount amount.'))),
    discount_description: v.optional(
      v.pipe(v.string(), v.description('Credit memo discount description.')),
    ),
    discount_tax_compensation_amount: v.optional(
      v.pipe(v.number(), v.description('Credit memo discount tax compensation amount.')),
    ),
    email_sent: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Credit memo email sent flag value.')),
    ),
    entity_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Credit memo ID.')),
    ),
    extension_attributes: v.optional(SalesDataCreditmemoExtensionInterfaceSchema),
    global_currency_code: v.optional(
      v.pipe(v.string(), v.description('Credit memo global currency code.')),
    ),
    grand_total: v.optional(v.pipe(v.number(), v.description('Credit memo grand total.'))),
    increment_id: v.optional(v.pipe(v.string(), v.description('Credit memo increment ID.'))),
    invoice_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Credit memo invoice ID.')),
    ),
    items: v.pipe(
      v.array(SalesDataCreditmemoItemInterfaceSchema),
      v.description('Array of credit memo items.'),
    ),
    order_currency_code: v.optional(
      v.pipe(v.string(), v.description('Credit memo order currency code.')),
    ),
    order_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Credit memo order ID.')),
    shipping_address_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Credit memo shipping address ID.')),
    ),
    shipping_amount: v.optional(v.pipe(v.number(), v.description('Credit memo shipping amount.'))),
    shipping_discount_tax_compensation_amount: v.optional(
      v.pipe(v.number(), v.description('Credit memo shipping discount tax compensation amount.')),
    ),
    shipping_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Credit memo shipping including tax.')),
    ),
    shipping_tax_amount: v.optional(
      v.pipe(v.number(), v.description('Credit memo shipping tax amount.')),
    ),
    state: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Credit memo state.'))),
    store_currency_code: v.optional(
      v.pipe(v.string(), v.description('Credit memo store currency code.')),
    ),
    store_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Credit memo store ID.')),
    ),
    store_to_base_rate: v.optional(
      v.pipe(v.number(), v.description('Credit memo store-to-base rate.')),
    ),
    store_to_order_rate: v.optional(
      v.pipe(v.number(), v.description('Credit memo store-to-order rate.')),
    ),
    subtotal: v.optional(v.pipe(v.number(), v.description('Credit memo subtotal.'))),
    subtotal_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Credit memo subtotal including tax.')),
    ),
    tax_amount: v.optional(v.pipe(v.number(), v.description('Credit memo tax amount.'))),
    transaction_id: v.optional(v.pipe(v.string(), v.description('Credit memo transaction ID.'))),
    updated_at: v.optional(v.pipe(v.string(), v.description('Credit memo updated-at timestamp.'))),
  }),
  v.description(
    'Credit memo interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
  ),
)

export type SalesDataCreditmemoInterface = v.InferOutput<typeof SalesDataCreditmemoInterfaceSchema>

export const SalesDataCreditmemoItemCreationExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemCreationInterface',
  ),
)

export type SalesDataCreditmemoItemCreationExtensionInterface = v.InferOutput<
  typeof SalesDataCreditmemoItemCreationExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemCreationInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(SalesDataCreditmemoItemCreationExtensionInterfaceSchema),
    order_item_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order item ID.')),
    qty: v.pipe(v.number(), v.description('Quantity.')),
  }),
  v.description('Interface CreditmemoItemCreationInterface'),
)

export type SalesDataCreditmemoItemCreationInterface = v.InferOutput<
  typeof SalesDataCreditmemoItemCreationInterfaceSchema
>

export const SalesDataCreditmemoSearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(SalesDataCreditmemoInterfaceSchema),
      v.description('Array of collection items.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(
    'Credit memo search result interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
  ),
)

export type SalesDataCreditmemoSearchResultInterface = v.InferOutput<
  typeof SalesDataCreditmemoSearchResultInterfaceSchema
>

export const SalesDataInvoiceCommentCreationExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentCreationInterface',
  ),
)

export type SalesDataInvoiceCommentCreationExtensionInterface = v.InferOutput<
  typeof SalesDataInvoiceCommentCreationExtensionInterfaceSchema
>

export const SalesDataInvoiceCommentCreationInterfaceSchema = v.pipe(
  v.object({
    comment: v.pipe(v.string(), v.description('Comment.')),
    extension_attributes: v.optional(SalesDataInvoiceCommentCreationExtensionInterfaceSchema),
    is_visible_on_front: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Is-visible-on-storefront flag value.'),
    ),
  }),
  v.description('Interface InvoiceCommentCreationInterface'),
)

export type SalesDataInvoiceCommentCreationInterface = v.InferOutput<
  typeof SalesDataInvoiceCommentCreationInterfaceSchema
>

export const SalesDataInvoiceCommentExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentInterface',
  ),
)

export type SalesDataInvoiceCommentExtensionInterface = v.InferOutput<
  typeof SalesDataInvoiceCommentExtensionInterfaceSchema
>

export const SalesDataInvoiceCommentInterfaceSchema = v.pipe(
  v.object({
    comment: v.pipe(v.string(), v.description('Comment.')),
    created_at: v.optional(v.pipe(v.string(), v.description('Created-at timestamp.'))),
    entity_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Invoice ID.'))),
    extension_attributes: v.optional(SalesDataInvoiceCommentExtensionInterfaceSchema),
    is_customer_notified: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Is-customer-notified flag value.'),
    ),
    is_visible_on_front: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Is-visible-on-storefront flag value.'),
    ),
    parent_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Parent ID.')),
  }),
  v.description(
    'Invoice comment interface. An invoice is a record of the receipt of payment for an order. An invoice can include comments that detail the invoice history.',
  ),
)

export type SalesDataInvoiceCommentInterface = v.InferOutput<
  typeof SalesDataInvoiceCommentInterfaceSchema
>

export const SalesDataInvoiceCommentSearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(SalesDataInvoiceCommentInterfaceSchema),
      v.description('Array of collection items.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(
    'Invoice comment search result interface. An invoice is a record of the receipt of payment for an order. An invoice can include comments that detail the invoice history.',
  ),
)

export type SalesDataInvoiceCommentSearchResultInterface = v.InferOutput<
  typeof SalesDataInvoiceCommentSearchResultInterfaceSchema
>

export const SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCreationArgumentsInterface',
  ),
)

export type SalesDataInvoiceCreationArgumentsExtensionInterface = v.InferOutput<
  typeof SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataInvoiceCreationArgumentsInterfaceSchema = v.pipe(
  v.partial(
    v.object({ extension_attributes: SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema }),
  ),
  v.description('Interface for creation arguments for Invoice.'),
)

export type SalesDataInvoiceCreationArgumentsInterface = v.InferOutput<
  typeof SalesDataInvoiceCreationArgumentsInterfaceSchema
>

export const SalesDataOrderAddressExtensionInterfaceSchema = v.pipe(
  v.partial(v.object({ checkout_fields: v.array(FrameworkAttributeInterfaceSchema) })),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderAddressInterface',
  ),
)

export type SalesDataOrderAddressExtensionInterface = v.InferOutput<
  typeof SalesDataOrderAddressExtensionInterfaceSchema
>

export const SalesDataOrderAddressInterfaceSchema = v.pipe(
  v.object({
    address_type: v.pipe(v.string(), v.description('Address type.')),
    city: v.pipe(v.string(), v.description('City.')),
    company: v.optional(v.pipe(v.string(), v.description('Company.'))),
    country_id: v.pipe(v.string(), v.description('Country ID.')),
    customer_address_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Country address ID.')),
    ),
    customer_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer ID.'))),
    email: v.optional(v.pipe(v.string(), v.description('Email address.'))),
    entity_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Order address ID.')),
    ),
    extension_attributes: v.optional(SalesDataOrderAddressExtensionInterfaceSchema),
    fax: v.optional(v.pipe(v.string(), v.description('Fax number.'))),
    firstname: v.pipe(v.string(), v.description('First name.')),
    lastname: v.pipe(v.string(), v.description('Last name.')),
    middlename: v.optional(v.pipe(v.string(), v.description('Middle name.'))),
    parent_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Parent ID.'))),
    postcode: v.pipe(v.string(), v.description('Postal code.')),
    prefix: v.optional(v.pipe(v.string(), v.description('Prefix.'))),
    region: v.optional(v.pipe(v.string(), v.description('Region.'))),
    region_code: v.optional(v.pipe(v.string(), v.description('Region code.'))),
    region_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Region ID.'))),
    street: v.optional(
      v.pipe(v.array(v.string()), v.description('Array of any street values. Otherwise, null.')),
    ),
    suffix: v.optional(v.pipe(v.string(), v.description('Suffix.'))),
    telephone: v.pipe(v.string(), v.description('Telephone number.')),
    vat_id: v.optional(v.pipe(v.string(), v.description('VAT ID.'))),
    vat_is_valid: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('VAT-is-valid flag value.')),
    ),
    vat_request_date: v.optional(v.pipe(v.string(), v.description('VAT request date.'))),
    vat_request_id: v.optional(v.pipe(v.string(), v.description('VAT request ID.'))),
    vat_request_success: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('VAT-request-success flag value.')),
    ),
  }),
  v.description(
    'Order address interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  ),
)

export type SalesDataOrderAddressInterface = v.InferOutput<
  typeof SalesDataOrderAddressInterfaceSchema
>

export const TaxDataAppliedTaxRateExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\AppliedTaxRateInterface',
  ),
)

export type TaxDataAppliedTaxRateExtensionInterface = v.InferOutput<
  typeof TaxDataAppliedTaxRateExtensionInterfaceSchema
>

export const TaxDataAppliedTaxRateInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('Code')),
      extension_attributes: TaxDataAppliedTaxRateExtensionInterfaceSchema,
      percent: v.pipe(v.number(), v.description('Tax Percent')),
      title: v.pipe(v.string(), v.description('Title')),
    }),
  ),
  v.description('Applied tax rate interface.'),
)

export type TaxDataAppliedTaxRateInterface = v.InferOutput<
  typeof TaxDataAppliedTaxRateInterfaceSchema
>

export const TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema = v.pipe(
  v.partial(v.object({ rates: v.array(TaxDataAppliedTaxRateInterfaceSchema) })),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsAppliedTaxInterface',
  ),
)

export type TaxDataOrderTaxDetailsAppliedTaxExtensionInterface = v.InferOutput<
  typeof TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema
>

export const TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema = v.pipe(
  v.object({
    amount: v.pipe(v.number(), v.description('Tax amount')),
    base_amount: v.pipe(v.number(), v.description('Tax amount in base currency')),
    code: v.optional(v.pipe(v.string(), v.description('Code'))),
    extension_attributes: v.optional(TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema),
    percent: v.optional(v.pipe(v.number(), v.description('Tax Percent'))),
    title: v.optional(v.pipe(v.string(), v.description('Title'))),
  }),
  v.description('Interface OrderTaxDetailsAppliedTaxInterface'),
)

export type TaxDataOrderTaxDetailsAppliedTaxInterface = v.InferOutput<
  typeof TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema
>

export const TaxDataOrderTaxDetailsItemExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsItemInterface',
  ),
)

export type TaxDataOrderTaxDetailsItemExtensionInterface = v.InferOutput<
  typeof TaxDataOrderTaxDetailsItemExtensionInterfaceSchema
>

export const TaxDataOrderTaxDetailsItemInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      applied_taxes: v.pipe(
        v.array(TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema),
        v.description('Applied taxes'),
      ),
      associated_item_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Associated item id if this item is associated with another item, null otherwise',
        ),
      ),
      extension_attributes: TaxDataOrderTaxDetailsItemExtensionInterfaceSchema,
      item_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Item id if this item is a product'),
      ),
      type: v.pipe(v.string(), v.description('Type (shipping, product, weee, gift wrapping, etc)')),
    }),
  ),
  v.description('Interface OrderTaxDetailsItemInterface'),
)

export type TaxDataOrderTaxDetailsItemInterface = v.InferOutput<
  typeof TaxDataOrderTaxDetailsItemInterfaceSchema
>

export const SalesDataShippingAssignmentExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingAssignmentInterface',
  ),
)

export type SalesDataShippingAssignmentExtensionInterface = v.InferOutput<
  typeof SalesDataShippingAssignmentExtensionInterfaceSchema
>

export const SalesDataOrderItemExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      gift_message: GiftMessageDataMessageInterfaceSchema,
      gw_base_price: v.string(),
      gw_base_price_invoiced: v.string(),
      gw_base_price_refunded: v.string(),
      gw_base_tax_amount: v.string(),
      gw_base_tax_amount_invoiced: v.string(),
      gw_base_tax_amount_refunded: v.string(),
      gw_id: v.string(),
      gw_price: v.string(),
      gw_price_invoiced: v.string(),
      gw_price_refunded: v.string(),
      gw_tax_amount: v.string(),
      gw_tax_amount_invoiced: v.string(),
      gw_tax_amount_refunded: v.string(),
      invoice_text_codes: v.array(v.string()),
      tax_codes: v.array(v.string()),
      vertex_tax_codes: v.array(v.string()),
    }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderItemInterface',
  ),
)

export type SalesDataOrderItemExtensionInterface = v.InferOutput<
  typeof SalesDataOrderItemExtensionInterfaceSchema
>

type SalesDataOrderItemInterfaceType = {
  additional_data?: string | undefined
  amount_refunded?: number | undefined
  applied_rule_ids?: string | undefined
  base_amount_refunded?: number | undefined
  base_cost?: number | undefined
  base_discount_amount?: number | undefined
  base_discount_invoiced?: number | undefined
  base_discount_refunded?: number | undefined
  base_discount_tax_compensation_amount?: number | undefined
  base_discount_tax_compensation_invoiced?: number | undefined
  base_discount_tax_compensation_refunded?: number | undefined
  base_original_price?: number | undefined
  base_price?: number | undefined
  base_price_incl_tax?: number | undefined
  base_row_invoiced?: number | undefined
  base_row_total?: number | undefined
  base_row_total_incl_tax?: number | undefined
  base_tax_amount?: number | undefined
  base_tax_before_discount?: number | undefined
  base_tax_invoiced?: number | undefined
  base_tax_refunded?: number | undefined
  base_weee_tax_applied_amount?: number | undefined
  base_weee_tax_applied_row_amnt?: number | undefined
  base_weee_tax_disposition?: number | undefined
  base_weee_tax_row_disposition?: number | undefined
  created_at?: string | undefined
  description?: string | undefined
  discount_amount?: number | undefined
  discount_invoiced?: number | undefined
  discount_percent?: number | undefined
  discount_refunded?: number | undefined
  discount_tax_compensation_amount?: number | undefined
  discount_tax_compensation_canceled?: number | undefined
  discount_tax_compensation_invoiced?: number | undefined
  discount_tax_compensation_refunded?: number | undefined
  event_id?: number | undefined
  ext_order_item_id?: string | undefined
  extension_attributes?:
    | v.InferOutput<typeof SalesDataOrderItemExtensionInterfaceSchema>
    | undefined
  free_shipping?: number | undefined
  gw_base_price?: number | undefined
  gw_base_price_invoiced?: number | undefined
  gw_base_price_refunded?: number | undefined
  gw_base_tax_amount?: number | undefined
  gw_base_tax_amount_invoiced?: number | undefined
  gw_base_tax_amount_refunded?: number | undefined
  gw_id?: number | undefined
  gw_price?: number | undefined
  gw_price_invoiced?: number | undefined
  gw_price_refunded?: number | undefined
  gw_tax_amount?: number | undefined
  gw_tax_amount_invoiced?: number | undefined
  gw_tax_amount_refunded?: number | undefined
  is_qty_decimal?: number | undefined
  is_virtual?: number | undefined
  item_id?: number | undefined
  locked_do_invoice?: number | undefined
  locked_do_ship?: number | undefined
  name?: string | undefined
  no_discount?: number | undefined
  order_id?: number | undefined
  original_price?: number | undefined
  parent_item?: SalesDataOrderItemInterfaceType | undefined
  parent_item_id?: number | undefined
  price?: number | undefined
  price_incl_tax?: number | undefined
  product_id?: number | undefined
  product_option?: v.InferOutput<typeof CatalogDataProductOptionInterfaceSchema> | undefined
  product_type?: string | undefined
  qty_backordered?: number | undefined
  qty_canceled?: number | undefined
  qty_invoiced?: number | undefined
  qty_ordered?: number | undefined
  qty_refunded?: number | undefined
  qty_returned?: number | undefined
  qty_shipped?: number | undefined
  quote_item_id?: number | undefined
  row_invoiced?: number | undefined
  row_total?: number | undefined
  row_total_incl_tax?: number | undefined
  row_weight?: number | undefined
  sku: string
  store_id?: number | undefined
  tax_amount?: number | undefined
  tax_before_discount?: number | undefined
  tax_canceled?: number | undefined
  tax_invoiced?: number | undefined
  tax_percent?: number | undefined
  tax_refunded?: number | undefined
  updated_at?: string | undefined
  weee_tax_applied?: string | undefined
  weee_tax_applied_amount?: number | undefined
  weee_tax_applied_row_amount?: number | undefined
  weee_tax_disposition?: number | undefined
  weee_tax_row_disposition?: number | undefined
  weight?: number | undefined
}

export const SalesDataOrderItemInterfaceSchema: v.GenericSchema<SalesDataOrderItemInterfaceType> =
  v.pipe(
    v.object({
      additional_data: v.optional(v.pipe(v.string(), v.description('Additional data.'))),
      amount_refunded: v.optional(v.pipe(v.number(), v.description('Amount refunded.'))),
      applied_rule_ids: v.optional(v.pipe(v.string(), v.description('Applied rule IDs.'))),
      base_amount_refunded: v.optional(v.pipe(v.number(), v.description('Base amount refunded.'))),
      base_cost: v.optional(v.pipe(v.number(), v.description('Base cost.'))),
      base_discount_amount: v.optional(v.pipe(v.number(), v.description('Base discount amount.'))),
      base_discount_invoiced: v.optional(
        v.pipe(v.number(), v.description('Base discount invoiced.')),
      ),
      base_discount_refunded: v.optional(
        v.pipe(v.number(), v.description('Base discount refunded.')),
      ),
      base_discount_tax_compensation_amount: v.optional(
        v.pipe(v.number(), v.description('Base discount tax compensation amount.')),
      ),
      base_discount_tax_compensation_invoiced: v.optional(
        v.pipe(v.number(), v.description('Base discount tax compensation invoiced.')),
      ),
      base_discount_tax_compensation_refunded: v.optional(
        v.pipe(v.number(), v.description('Base discount tax compensation refunded.')),
      ),
      base_original_price: v.optional(v.pipe(v.number(), v.description('Base original price.'))),
      base_price: v.optional(v.pipe(v.number(), v.description('Base price.'))),
      base_price_incl_tax: v.optional(
        v.pipe(v.number(), v.description('Base price including tax.')),
      ),
      base_row_invoiced: v.optional(v.pipe(v.number(), v.description('Base row invoiced.'))),
      base_row_total: v.optional(v.pipe(v.number(), v.description('Base row total.'))),
      base_row_total_incl_tax: v.optional(
        v.pipe(v.number(), v.description('Base row total including tax.')),
      ),
      base_tax_amount: v.optional(v.pipe(v.number(), v.description('Base tax amount.'))),
      base_tax_before_discount: v.optional(
        v.pipe(v.number(), v.description('Base tax before discount.')),
      ),
      base_tax_invoiced: v.optional(v.pipe(v.number(), v.description('Base tax invoiced.'))),
      base_tax_refunded: v.optional(v.pipe(v.number(), v.description('Base tax refunded.'))),
      base_weee_tax_applied_amount: v.optional(
        v.pipe(v.number(), v.description('Base WEEE tax applied amount.')),
      ),
      base_weee_tax_applied_row_amnt: v.optional(
        v.pipe(v.number(), v.description('Base WEEE tax applied row amount.')),
      ),
      base_weee_tax_disposition: v.optional(
        v.pipe(v.number(), v.description('Base WEEE tax disposition.')),
      ),
      base_weee_tax_row_disposition: v.optional(
        v.pipe(v.number(), v.description('Base WEEE tax row disposition.')),
      ),
      created_at: v.optional(v.pipe(v.string(), v.description('Created-at timestamp.'))),
      description: v.optional(v.pipe(v.string(), v.description('Description.'))),
      discount_amount: v.optional(v.pipe(v.number(), v.description('Discount amount.'))),
      discount_invoiced: v.optional(v.pipe(v.number(), v.description('Discount invoiced.'))),
      discount_percent: v.optional(v.pipe(v.number(), v.description('Discount percent.'))),
      discount_refunded: v.optional(v.pipe(v.number(), v.description('Discount refunded.'))),
      discount_tax_compensation_amount: v.optional(
        v.pipe(v.number(), v.description('Discount tax compensation amount.')),
      ),
      discount_tax_compensation_canceled: v.optional(
        v.pipe(v.number(), v.description('Discount tax compensation canceled.')),
      ),
      discount_tax_compensation_invoiced: v.optional(
        v.pipe(v.number(), v.description('Discount tax compensation invoiced.')),
      ),
      discount_tax_compensation_refunded: v.optional(
        v.pipe(v.number(), v.description('Discount tax compensation refunded.')),
      ),
      event_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Event ID.'))),
      ext_order_item_id: v.optional(v.pipe(v.string(), v.description('External order item ID.'))),
      extension_attributes: v.optional(SalesDataOrderItemExtensionInterfaceSchema),
      free_shipping: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Free-shipping flag value.')),
      ),
      gw_base_price: v.optional(v.pipe(v.number(), v.description('GW base price.'))),
      gw_base_price_invoiced: v.optional(
        v.pipe(v.number(), v.description('GW base price invoiced.')),
      ),
      gw_base_price_refunded: v.optional(
        v.pipe(v.number(), v.description('GW base price refunded.')),
      ),
      gw_base_tax_amount: v.optional(v.pipe(v.number(), v.description('GW base tax amount.'))),
      gw_base_tax_amount_invoiced: v.optional(
        v.pipe(v.number(), v.description('GW base tax amount invoiced.')),
      ),
      gw_base_tax_amount_refunded: v.optional(
        v.pipe(v.number(), v.description('GW base tax amount refunded.')),
      ),
      gw_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('GW ID.'))),
      gw_price: v.optional(v.pipe(v.number(), v.description('GW price.'))),
      gw_price_invoiced: v.optional(v.pipe(v.number(), v.description('GW price invoiced.'))),
      gw_price_refunded: v.optional(v.pipe(v.number(), v.description('GW price refunded.'))),
      gw_tax_amount: v.optional(v.pipe(v.number(), v.description('GW tax amount.'))),
      gw_tax_amount_invoiced: v.optional(
        v.pipe(v.number(), v.description('GW tax amount invoiced.')),
      ),
      gw_tax_amount_refunded: v.optional(
        v.pipe(v.number(), v.description('GW tax amount refunded.')),
      ),
      is_qty_decimal: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Is-quantity-decimal flag value.')),
      ),
      is_virtual: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Is-virtual flag value.')),
      ),
      item_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Item ID.'))),
      locked_do_invoice: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Locked DO invoice flag value.')),
      ),
      locked_do_ship: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Locked DO ship flag value.')),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Name.'))),
      no_discount: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('No-discount flag value.')),
      ),
      order_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.'))),
      original_price: v.optional(v.pipe(v.number(), v.description('Original price.'))),
      parent_item: v.optional(v.lazy(() => SalesDataOrderItemInterfaceSchema)),
      parent_item_id: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Parent item ID.')),
      ),
      price: v.optional(v.pipe(v.number(), v.description('Price.'))),
      price_incl_tax: v.optional(v.pipe(v.number(), v.description('Price including tax.'))),
      product_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Product ID.'))),
      product_option: v.optional(CatalogDataProductOptionInterfaceSchema),
      product_type: v.optional(v.pipe(v.string(), v.description('Product type.'))),
      qty_backordered: v.optional(v.pipe(v.number(), v.description('Quantity backordered.'))),
      qty_canceled: v.optional(v.pipe(v.number(), v.description('Quantity canceled.'))),
      qty_invoiced: v.optional(v.pipe(v.number(), v.description('Quantity invoiced.'))),
      qty_ordered: v.optional(v.pipe(v.number(), v.description('Quantity ordered.'))),
      qty_refunded: v.optional(v.pipe(v.number(), v.description('Quantity refunded.'))),
      qty_returned: v.optional(v.pipe(v.number(), v.description('Quantity returned.'))),
      qty_shipped: v.optional(v.pipe(v.number(), v.description('Quantity shipped.'))),
      quote_item_id: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Quote item ID.')),
      ),
      row_invoiced: v.optional(v.pipe(v.number(), v.description('Row invoiced.'))),
      row_total: v.optional(v.pipe(v.number(), v.description('Row total.'))),
      row_total_incl_tax: v.optional(v.pipe(v.number(), v.description('Row total including tax.'))),
      row_weight: v.optional(v.pipe(v.number(), v.description('Row weight.'))),
      sku: v.pipe(v.string(), v.description('SKU.')),
      store_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Store ID.'))),
      tax_amount: v.optional(v.pipe(v.number(), v.description('Tax amount.'))),
      tax_before_discount: v.optional(v.pipe(v.number(), v.description('Tax before discount.'))),
      tax_canceled: v.optional(v.pipe(v.number(), v.description('Tax canceled.'))),
      tax_invoiced: v.optional(v.pipe(v.number(), v.description('Tax invoiced.'))),
      tax_percent: v.optional(v.pipe(v.number(), v.description('Tax percent.'))),
      tax_refunded: v.optional(v.pipe(v.number(), v.description('Tax refunded.'))),
      updated_at: v.optional(v.pipe(v.string(), v.description('Updated-at timestamp.'))),
      weee_tax_applied: v.optional(v.pipe(v.string(), v.description('WEEE tax applied.'))),
      weee_tax_applied_amount: v.optional(
        v.pipe(v.number(), v.description('WEEE tax applied amount.')),
      ),
      weee_tax_applied_row_amount: v.optional(
        v.pipe(v.number(), v.description('WEEE tax applied row amount.')),
      ),
      weee_tax_disposition: v.optional(v.pipe(v.number(), v.description('WEEE tax disposition.'))),
      weee_tax_row_disposition: v.optional(
        v.pipe(v.number(), v.description('WEEE tax row disposition.')),
      ),
      weight: v.optional(v.pipe(v.number(), v.description('Weight.'))),
    }),
    v.description(
      'Order item interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
    ),
  )

export type SalesDataOrderItemInterface = v.InferOutput<typeof SalesDataOrderItemInterfaceSchema>

export const TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema = v.pipe(
  v.object({
    city: v.string(),
    collection_point_id: v.string(),
    country: v.string(),
    name: v.string(),
    postcode: v.string(),
    recipient_address_id: v.pipe(v.number(), v.integer()),
    region: v.string(),
    street: v.array(v.string()),
  }),
  v.description('Temando Order Collection Point Interface – Order Details/Fulfillment'),
)

export type TemandoShippingDataCollectionPointOrderCollectionPointInterface = v.InferOutput<
  typeof TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema
>

export const TemandoShippingDataOrderShippingExperienceInterfaceSchema = v.pipe(
  v.object({ code: v.string(), cost: v.number(), label: v.string() }),
  v.description(
    'Temando Shipping Experience Interface Local representation of a shipping rate in checkout. A set of shipping experiences is the result of creating an order at the Temando platform. (!) Needs to reside in Api namespace because selected shipping experience is exposed to public as a ShippingInterface extension attribute.',
  ),
)

export type TemandoShippingDataOrderShippingExperienceInterface = v.InferOutput<
  typeof TemandoShippingDataOrderShippingExperienceInterfaceSchema
>

export const SalesDataShippingExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      collection_point: TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema,
      ext_order_id: v.string(),
      shipping_experience: TemandoShippingDataOrderShippingExperienceInterfaceSchema,
    }),
  ),
  v.description('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingInterface'),
)

export type SalesDataShippingExtensionInterface = v.InferOutput<
  typeof SalesDataShippingExtensionInterfaceSchema
>

export const SalesDataTotalExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TotalInterface'),
)

export type SalesDataTotalExtensionInterface = v.InferOutput<
  typeof SalesDataTotalExtensionInterfaceSchema
>

export const SalesDataTotalInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      base_shipping_amount: v.pipe(v.number(), v.description('Base shipping amount.')),
      base_shipping_canceled: v.pipe(v.number(), v.description('Base shipping canceled.')),
      base_shipping_discount_amount: v.pipe(
        v.number(),
        v.description('Base shipping discount amount.'),
      ),
      base_shipping_discount_tax_compensation_amnt: v.pipe(
        v.number(),
        v.description('Base shipping discount tax compensation amount.'),
      ),
      base_shipping_incl_tax: v.pipe(v.number(), v.description('Base shipping including tax.')),
      base_shipping_invoiced: v.pipe(v.number(), v.description('Base shipping invoiced.')),
      base_shipping_refunded: v.pipe(v.number(), v.description('Base shipping refunded.')),
      base_shipping_tax_amount: v.pipe(v.number(), v.description('Base shipping tax amount.')),
      base_shipping_tax_refunded: v.pipe(v.number(), v.description('Base shipping tax refunded.')),
      extension_attributes: SalesDataTotalExtensionInterfaceSchema,
      shipping_amount: v.pipe(v.number(), v.description('Shipping amount.')),
      shipping_canceled: v.pipe(v.number(), v.description('Shipping canceled amount.')),
      shipping_discount_amount: v.pipe(v.number(), v.description('Shipping discount amount.')),
      shipping_discount_tax_compensation_amount: v.pipe(
        v.number(),
        v.description('Shipping discount tax compensation amount.'),
      ),
      shipping_incl_tax: v.pipe(v.number(), v.description('Shipping including tax amount.')),
      shipping_invoiced: v.pipe(v.number(), v.description('Shipping invoiced amount.')),
      shipping_refunded: v.pipe(v.number(), v.description('Shipping refunded amount.')),
      shipping_tax_amount: v.pipe(v.number(), v.description('Shipping tax amount.')),
      shipping_tax_refunded: v.pipe(v.number(), v.description('Shipping tax refunded amount.')),
    }),
  ),
  v.description('Interface TotalInterface'),
)

export type SalesDataTotalInterface = v.InferOutput<typeof SalesDataTotalInterfaceSchema>

export const SalesDataShippingInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      address: SalesDataOrderAddressInterfaceSchema,
      extension_attributes: SalesDataShippingExtensionInterfaceSchema,
      method: v.pipe(v.string(), v.description('Shipping method')),
      total: SalesDataTotalInterfaceSchema,
    }),
  ),
  v.description('Interface ShippingInterface'),
)

export type SalesDataShippingInterface = v.InferOutput<typeof SalesDataShippingInterfaceSchema>

export const SalesDataShippingAssignmentInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(SalesDataShippingAssignmentExtensionInterfaceSchema),
    items: v.pipe(
      v.array(SalesDataOrderItemInterfaceSchema),
      v.description('Order items of shipping assignment'),
    ),
    shipping: SalesDataShippingInterfaceSchema,
    stock_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Stock id'))),
  }),
  v.description('Interface ShippingAssignmentInterface'),
)

export type SalesDataShippingAssignmentInterface = v.InferOutput<
  typeof SalesDataShippingAssignmentInterfaceSchema
>

export const SalesDataOrderExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      amazon_order_reference_id: v.string(),
      applied_taxes: v.array(TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema),
      base_customer_balance_amount: v.number(),
      base_customer_balance_invoiced: v.number(),
      base_customer_balance_refunded: v.number(),
      base_customer_balance_total_refunded: v.number(),
      base_gift_cards_amount: v.number(),
      base_gift_cards_invoiced: v.number(),
      base_gift_cards_refunded: v.number(),
      base_reward_currency_amount: v.number(),
      company_order_attributes: CompanyDataCompanyOrderInterfaceSchema,
      converting_from_quote: v.boolean(),
      customer_balance_amount: v.number(),
      customer_balance_invoiced: v.number(),
      customer_balance_refunded: v.number(),
      customer_balance_total_refunded: v.number(),
      gift_cards: v.array(GiftCardAccountDataGiftCardInterfaceSchema),
      gift_cards_amount: v.number(),
      gift_cards_invoiced: v.number(),
      gift_cards_refunded: v.number(),
      gift_message: GiftMessageDataMessageInterfaceSchema,
      gw_add_card: v.string(),
      gw_allow_gift_receipt: v.string(),
      gw_base_price: v.string(),
      gw_base_price_incl_tax: v.string(),
      gw_base_price_invoiced: v.string(),
      gw_base_price_refunded: v.string(),
      gw_base_tax_amount: v.string(),
      gw_base_tax_amount_invoiced: v.string(),
      gw_base_tax_amount_refunded: v.string(),
      gw_card_base_price: v.string(),
      gw_card_base_price_incl_tax: v.string(),
      gw_card_base_price_invoiced: v.string(),
      gw_card_base_price_refunded: v.string(),
      gw_card_base_tax_amount: v.string(),
      gw_card_base_tax_invoiced: v.string(),
      gw_card_base_tax_refunded: v.string(),
      gw_card_price: v.string(),
      gw_card_price_incl_tax: v.string(),
      gw_card_price_invoiced: v.string(),
      gw_card_price_refunded: v.string(),
      gw_card_tax_amount: v.string(),
      gw_card_tax_invoiced: v.string(),
      gw_card_tax_refunded: v.string(),
      gw_id: v.string(),
      gw_items_base_price: v.string(),
      gw_items_base_price_incl_tax: v.string(),
      gw_items_base_price_invoiced: v.string(),
      gw_items_base_price_refunded: v.string(),
      gw_items_base_tax_amount: v.string(),
      gw_items_base_tax_invoiced: v.string(),
      gw_items_base_tax_refunded: v.string(),
      gw_items_price: v.string(),
      gw_items_price_incl_tax: v.string(),
      gw_items_price_invoiced: v.string(),
      gw_items_price_refunded: v.string(),
      gw_items_tax_amount: v.string(),
      gw_items_tax_invoiced: v.string(),
      gw_items_tax_refunded: v.string(),
      gw_price: v.string(),
      gw_price_incl_tax: v.string(),
      gw_price_invoiced: v.string(),
      gw_price_refunded: v.string(),
      gw_tax_amount: v.string(),
      gw_tax_amount_invoiced: v.string(),
      gw_tax_amount_refunded: v.string(),
      item_applied_taxes: v.array(TaxDataOrderTaxDetailsItemInterfaceSchema),
      payment_additional_info: v.array(PaymentDataPaymentAdditionalInfoInterfaceSchema),
      reward_currency_amount: v.number(),
      reward_points_balance: v.pipe(v.number(), v.integer()),
      shipping_assignments: v.array(SalesDataShippingAssignmentInterfaceSchema),
    }),
  ),
  v.description('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderInterface'),
)

export type SalesDataOrderExtensionInterface = v.InferOutput<
  typeof SalesDataOrderExtensionInterfaceSchema
>

export const VaultDataPaymentTokenInterfaceSchema = v.pipe(
  v.object({
    created_at: v.optional(v.pipe(v.string(), v.description('Token creation timestamp'))),
    customer_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer ID.'))),
    entity_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Entity ID.'))),
    expires_at: v.optional(v.pipe(v.string(), v.description('Token expiration timestamp'))),
    gateway_token: v.pipe(v.string(), v.description('Gateway token ID')),
    is_active: v.pipe(v.boolean(), v.description('Is active.')),
    is_visible: v.pipe(v.boolean(), v.description('Is visible.')),
    payment_method_code: v.pipe(v.string(), v.description('Payment method code')),
    public_hash: v.pipe(v.string(), v.description('Public hash')),
    token_details: v.pipe(v.string(), v.description('Token details')),
    type: v.pipe(v.string(), v.description('Type')),
  }),
  v.description('Gateway vault payment token interface.'),
)

export type VaultDataPaymentTokenInterface = v.InferOutput<
  typeof VaultDataPaymentTokenInterfaceSchema
>

export const SalesDataOrderPaymentExtensionInterfaceSchema = v.pipe(
  v.partial(v.object({ vault_payment_token: VaultDataPaymentTokenInterfaceSchema })),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderPaymentInterface',
  ),
)

export type SalesDataOrderPaymentExtensionInterface = v.InferOutput<
  typeof SalesDataOrderPaymentExtensionInterfaceSchema
>

export const SalesDataOrderPaymentInterfaceSchema = v.pipe(
  v.object({
    account_status: v.pipe(v.string(), v.description('Account status.')),
    additional_data: v.optional(v.pipe(v.string(), v.description('Additional data.'))),
    additional_information: v.pipe(
      v.array(v.string()),
      v.description('Array of additional information.'),
    ),
    address_status: v.optional(v.pipe(v.string(), v.description('Address status.'))),
    amount_authorized: v.optional(v.pipe(v.number(), v.description('Amount authorized.'))),
    amount_canceled: v.optional(v.pipe(v.number(), v.description('Amount canceled.'))),
    amount_ordered: v.optional(v.pipe(v.number(), v.description('Amount ordered.'))),
    amount_paid: v.optional(v.pipe(v.number(), v.description('Amount paid.'))),
    amount_refunded: v.optional(v.pipe(v.number(), v.description('Amount refunded.'))),
    anet_trans_method: v.optional(v.pipe(v.string(), v.description('Anet transaction method.'))),
    base_amount_authorized: v.optional(
      v.pipe(v.number(), v.description('Base amount authorized.')),
    ),
    base_amount_canceled: v.optional(v.pipe(v.number(), v.description('Base amount canceled.'))),
    base_amount_ordered: v.optional(v.pipe(v.number(), v.description('Base amount ordered.'))),
    base_amount_paid: v.optional(v.pipe(v.number(), v.description('Base amount paid.'))),
    base_amount_paid_online: v.optional(
      v.pipe(v.number(), v.description('Base amount paid online.')),
    ),
    base_amount_refunded: v.optional(v.pipe(v.number(), v.description('Base amount refunded.'))),
    base_amount_refunded_online: v.optional(
      v.pipe(v.number(), v.description('Base amount refunded online.')),
    ),
    base_shipping_amount: v.optional(v.pipe(v.number(), v.description('Base shipping amount.'))),
    base_shipping_captured: v.optional(
      v.pipe(v.number(), v.description('Base shipping captured amount.')),
    ),
    base_shipping_refunded: v.optional(
      v.pipe(v.number(), v.description('Base shipping refunded amount.')),
    ),
    cc_approval: v.optional(v.pipe(v.string(), v.description('Credit card approval.'))),
    cc_avs_status: v.optional(v.pipe(v.string(), v.description('Credit card avs status.'))),
    cc_cid_status: v.optional(v.pipe(v.string(), v.description('Credit card CID status.'))),
    cc_debug_request_body: v.optional(
      v.pipe(v.string(), v.description('Credit card debug request body.')),
    ),
    cc_debug_response_body: v.optional(
      v.pipe(v.string(), v.description('Credit card debug response body.')),
    ),
    cc_debug_response_serialized: v.optional(
      v.pipe(v.string(), v.description('Credit card debug response serialized.')),
    ),
    cc_exp_month: v.optional(v.pipe(v.string(), v.description('Credit card expiration month.'))),
    cc_exp_year: v.optional(v.pipe(v.string(), v.description('Credit card expiration year.'))),
    cc_last4: v.pipe(v.string(), v.description('Last four digits of the credit card.')),
    cc_number_enc: v.optional(v.pipe(v.string(), v.description('Encrypted credit card number.'))),
    cc_owner: v.optional(v.pipe(v.string(), v.description('Credit card number.'))),
    cc_secure_verify: v.optional(v.pipe(v.string(), v.description('Credit card secure verify.'))),
    cc_ss_issue: v.optional(v.pipe(v.string(), v.description('Credit card SS issue.'))),
    cc_ss_start_month: v.optional(v.pipe(v.string(), v.description('Credit card SS start month.'))),
    cc_ss_start_year: v.optional(v.pipe(v.string(), v.description('Credit card SS start year.'))),
    cc_status: v.optional(v.pipe(v.string(), v.description('Credit card status.'))),
    cc_status_description: v.optional(
      v.pipe(v.string(), v.description('Credit card status description.')),
    ),
    cc_trans_id: v.optional(v.pipe(v.string(), v.description('Credit card transaction ID.'))),
    cc_type: v.optional(v.pipe(v.string(), v.description('Credit card type.'))),
    echeck_account_name: v.optional(v.pipe(v.string(), v.description('eCheck account name.'))),
    echeck_account_type: v.optional(v.pipe(v.string(), v.description('eCheck account type.'))),
    echeck_bank_name: v.optional(v.pipe(v.string(), v.description('eCheck bank name.'))),
    echeck_routing_number: v.optional(v.pipe(v.string(), v.description('eCheck routing number.'))),
    echeck_type: v.optional(v.pipe(v.string(), v.description('eCheck type.'))),
    entity_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Entity ID.'))),
    extension_attributes: v.optional(SalesDataOrderPaymentExtensionInterfaceSchema),
    last_trans_id: v.optional(v.pipe(v.string(), v.description('Last transaction ID.'))),
    method: v.pipe(v.string(), v.description('Method.')),
    parent_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Parent ID.'))),
    po_number: v.optional(v.pipe(v.string(), v.description('PO number.'))),
    protection_eligibility: v.optional(
      v.pipe(v.string(), v.description('Protection eligibility.')),
    ),
    quote_payment_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Quote payment ID.')),
    ),
    shipping_amount: v.optional(v.pipe(v.number(), v.description('Shipping amount.'))),
    shipping_captured: v.optional(v.pipe(v.number(), v.description('Shipping captured.'))),
    shipping_refunded: v.optional(v.pipe(v.number(), v.description('Shipping refunded.'))),
  }),
  v.description(
    'Order payment interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  ),
)

export type SalesDataOrderPaymentInterface = v.InferOutput<
  typeof SalesDataOrderPaymentInterfaceSchema
>

export const SalesDataOrderStatusHistoryExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderStatusHistoryInterface',
  ),
)

export type SalesDataOrderStatusHistoryExtensionInterface = v.InferOutput<
  typeof SalesDataOrderStatusHistoryExtensionInterfaceSchema
>

export const SalesDataOrderStatusHistoryInterfaceSchema = v.pipe(
  v.object({
    comment: v.pipe(v.string(), v.description('Comment.')),
    created_at: v.optional(v.pipe(v.string(), v.description('Created-at timestamp.'))),
    entity_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Order status history ID.')),
    ),
    entity_name: v.optional(v.pipe(v.string(), v.description('Entity name.'))),
    extension_attributes: v.optional(SalesDataOrderStatusHistoryExtensionInterfaceSchema),
    is_customer_notified: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Is-customer-notified flag value.'),
    ),
    is_visible_on_front: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Is-visible-on-storefront flag value.'),
    ),
    parent_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Parent ID.')),
    status: v.optional(v.pipe(v.string(), v.description('Status.'))),
  }),
  v.description(
    'Order status history interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  ),
)

export type SalesDataOrderStatusHistoryInterface = v.InferOutput<
  typeof SalesDataOrderStatusHistoryInterfaceSchema
>

export const SalesDataOrderInterfaceSchema = v.pipe(
  v.object({
    adjustment_negative: v.optional(
      v.pipe(v.number(), v.description('Negative adjustment value.')),
    ),
    adjustment_positive: v.optional(
      v.pipe(v.number(), v.description('Positive adjustment value.')),
    ),
    applied_rule_ids: v.optional(v.pipe(v.string(), v.description('Applied rule IDs.'))),
    base_adjustment_negative: v.optional(
      v.pipe(v.number(), v.description('Base negative adjustment value.')),
    ),
    base_adjustment_positive: v.optional(
      v.pipe(v.number(), v.description('Base positive adjustment value.')),
    ),
    base_currency_code: v.optional(v.pipe(v.string(), v.description('Base currency code.'))),
    base_discount_amount: v.optional(v.pipe(v.number(), v.description('Base discount amount.'))),
    base_discount_canceled: v.optional(
      v.pipe(v.number(), v.description('Base discount canceled.')),
    ),
    base_discount_invoiced: v.optional(
      v.pipe(v.number(), v.description('Base discount invoiced.')),
    ),
    base_discount_refunded: v.optional(
      v.pipe(v.number(), v.description('Base discount refunded.')),
    ),
    base_discount_tax_compensation_amount: v.optional(
      v.pipe(v.number(), v.description('Base discount tax compensation amount.')),
    ),
    base_discount_tax_compensation_invoiced: v.optional(
      v.pipe(v.number(), v.description('Base discount tax compensation invoiced.')),
    ),
    base_discount_tax_compensation_refunded: v.optional(
      v.pipe(v.number(), v.description('Base discount tax compensation refunded.')),
    ),
    base_grand_total: v.pipe(v.number(), v.description('Base grand total.')),
    base_shipping_amount: v.optional(v.pipe(v.number(), v.description('Base shipping amount.'))),
    base_shipping_canceled: v.optional(
      v.pipe(v.number(), v.description('Base shipping canceled.')),
    ),
    base_shipping_discount_amount: v.optional(
      v.pipe(v.number(), v.description('Base shipping discount amount.')),
    ),
    base_shipping_discount_tax_compensation_amnt: v.optional(
      v.pipe(v.number(), v.description('Base shipping discount tax compensation amount.')),
    ),
    base_shipping_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Base shipping including tax.')),
    ),
    base_shipping_invoiced: v.optional(
      v.pipe(v.number(), v.description('Base shipping invoiced.')),
    ),
    base_shipping_refunded: v.optional(
      v.pipe(v.number(), v.description('Base shipping refunded.')),
    ),
    base_shipping_tax_amount: v.optional(
      v.pipe(v.number(), v.description('Base shipping tax amount.')),
    ),
    base_shipping_tax_refunded: v.optional(
      v.pipe(v.number(), v.description('Base shipping tax refunded.')),
    ),
    base_subtotal: v.optional(v.pipe(v.number(), v.description('Base subtotal.'))),
    base_subtotal_canceled: v.optional(
      v.pipe(v.number(), v.description('Base subtotal canceled.')),
    ),
    base_subtotal_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Base subtotal including tax.')),
    ),
    base_subtotal_invoiced: v.optional(
      v.pipe(v.number(), v.description('Base subtotal invoiced.')),
    ),
    base_subtotal_refunded: v.optional(
      v.pipe(v.number(), v.description('Base subtotal refunded.')),
    ),
    base_tax_amount: v.optional(v.pipe(v.number(), v.description('Base tax amount.'))),
    base_tax_canceled: v.optional(v.pipe(v.number(), v.description('Base tax canceled.'))),
    base_tax_invoiced: v.optional(v.pipe(v.number(), v.description('Base tax invoiced.'))),
    base_tax_refunded: v.optional(v.pipe(v.number(), v.description('Base tax refunded.'))),
    base_to_global_rate: v.optional(v.pipe(v.number(), v.description('Base-to-global rate.'))),
    base_to_order_rate: v.optional(v.pipe(v.number(), v.description('Base-to-order rate.'))),
    base_total_canceled: v.optional(v.pipe(v.number(), v.description('Base total canceled.'))),
    base_total_due: v.optional(v.pipe(v.number(), v.description('Base total due.'))),
    base_total_invoiced: v.optional(v.pipe(v.number(), v.description('Base total invoiced.'))),
    base_total_invoiced_cost: v.optional(
      v.pipe(v.number(), v.description('Base total invoiced cost.')),
    ),
    base_total_offline_refunded: v.optional(
      v.pipe(v.number(), v.description('Base total offline refunded.')),
    ),
    base_total_online_refunded: v.optional(
      v.pipe(v.number(), v.description('Base total online refunded.')),
    ),
    base_total_paid: v.optional(v.pipe(v.number(), v.description('Base total paid.'))),
    base_total_qty_ordered: v.optional(
      v.pipe(v.number(), v.description('Base total quantity ordered.')),
    ),
    base_total_refunded: v.optional(v.pipe(v.number(), v.description('Base total refunded.'))),
    billing_address: v.optional(SalesDataOrderAddressInterfaceSchema),
    billing_address_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Billing address ID.')),
    ),
    can_ship_partially: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Can-ship-partially flag value.')),
    ),
    can_ship_partially_item: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Can-ship-partially-item flag value.')),
    ),
    coupon_code: v.optional(v.pipe(v.string(), v.description('Coupon code.'))),
    created_at: v.optional(v.pipe(v.string(), v.description('Created-at timestamp.'))),
    customer_dob: v.optional(v.pipe(v.string(), v.description('Customer date-of-birth (DOB).'))),
    customer_email: v.pipe(v.string(), v.description('Customer email address.')),
    customer_firstname: v.optional(v.pipe(v.string(), v.description('Customer first name.'))),
    customer_gender: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer gender.')),
    ),
    customer_group_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer group ID.')),
    ),
    customer_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer ID.'))),
    customer_is_guest: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer-is-guest flag value.')),
    ),
    customer_lastname: v.optional(v.pipe(v.string(), v.description('Customer last name.'))),
    customer_middlename: v.optional(v.pipe(v.string(), v.description('Customer middle name.'))),
    customer_note: v.optional(v.pipe(v.string(), v.description('Customer note.'))),
    customer_note_notify: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer-note-notify flag value.')),
    ),
    customer_prefix: v.optional(v.pipe(v.string(), v.description('Customer prefix.'))),
    customer_suffix: v.optional(v.pipe(v.string(), v.description('Customer suffix.'))),
    customer_taxvat: v.optional(
      v.pipe(v.string(), v.description('Customer value-added tax (VAT).')),
    ),
    discount_amount: v.optional(v.pipe(v.number(), v.description('Discount amount.'))),
    discount_canceled: v.optional(v.pipe(v.number(), v.description('Discount canceled.'))),
    discount_description: v.optional(v.pipe(v.string(), v.description('Discount description.'))),
    discount_invoiced: v.optional(v.pipe(v.number(), v.description('Discount invoiced.'))),
    discount_refunded: v.optional(v.pipe(v.number(), v.description('Discount refunded amount.'))),
    discount_tax_compensation_amount: v.optional(
      v.pipe(v.number(), v.description('Discount tax compensation amount.')),
    ),
    discount_tax_compensation_invoiced: v.optional(
      v.pipe(v.number(), v.description('Discount tax compensation invoiced amount.')),
    ),
    discount_tax_compensation_refunded: v.optional(
      v.pipe(v.number(), v.description('Discount tax compensation refunded amount.')),
    ),
    edit_increment: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Edit increment value.')),
    ),
    email_sent: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Email-sent flag value.')),
    ),
    entity_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.'))),
    ext_customer_id: v.optional(v.pipe(v.string(), v.description('External customer ID.'))),
    ext_order_id: v.optional(v.pipe(v.string(), v.description('External order ID.'))),
    extension_attributes: v.optional(SalesDataOrderExtensionInterfaceSchema),
    forced_shipment_with_invoice: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Forced-shipment-with-invoice flag value.'),
      ),
    ),
    global_currency_code: v.optional(v.pipe(v.string(), v.description('Global currency code.'))),
    grand_total: v.pipe(v.number(), v.description('Grand total.')),
    hold_before_state: v.optional(v.pipe(v.string(), v.description('Hold before state.'))),
    hold_before_status: v.optional(v.pipe(v.string(), v.description('Hold before status.'))),
    increment_id: v.optional(v.pipe(v.string(), v.description('Increment ID.'))),
    is_virtual: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Is-virtual flag value.')),
    ),
    items: v.pipe(v.array(SalesDataOrderItemInterfaceSchema), v.description('Array of items.')),
    order_currency_code: v.optional(v.pipe(v.string(), v.description('Order currency code.'))),
    original_increment_id: v.optional(v.pipe(v.string(), v.description('Original increment ID.'))),
    payment: v.optional(SalesDataOrderPaymentInterfaceSchema),
    payment_auth_expiration: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Payment authorization expiration date.'),
      ),
    ),
    payment_authorization_amount: v.optional(
      v.pipe(v.number(), v.description('Payment authorization amount.')),
    ),
    protect_code: v.optional(v.pipe(v.string(), v.description('Protect code.'))),
    quote_address_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Quote address ID.')),
    ),
    quote_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Quote ID.'))),
    relation_child_id: v.optional(v.pipe(v.string(), v.description('Relation child ID.'))),
    relation_child_real_id: v.optional(
      v.pipe(v.string(), v.description('Relation child real ID.')),
    ),
    relation_parent_id: v.optional(v.pipe(v.string(), v.description('Relation parent ID.'))),
    relation_parent_real_id: v.optional(
      v.pipe(v.string(), v.description('Relation parent real ID.')),
    ),
    remote_ip: v.optional(v.pipe(v.string(), v.description('Remote IP address.'))),
    shipping_amount: v.optional(v.pipe(v.number(), v.description('Shipping amount.'))),
    shipping_canceled: v.optional(v.pipe(v.number(), v.description('Shipping canceled amount.'))),
    shipping_description: v.optional(v.pipe(v.string(), v.description('Shipping description.'))),
    shipping_discount_amount: v.optional(
      v.pipe(v.number(), v.description('Shipping discount amount.')),
    ),
    shipping_discount_tax_compensation_amount: v.optional(
      v.pipe(v.number(), v.description('Shipping discount tax compensation amount.')),
    ),
    shipping_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Shipping including tax amount.')),
    ),
    shipping_invoiced: v.optional(v.pipe(v.number(), v.description('Shipping invoiced amount.'))),
    shipping_refunded: v.optional(v.pipe(v.number(), v.description('Shipping refunded amount.'))),
    shipping_tax_amount: v.optional(v.pipe(v.number(), v.description('Shipping tax amount.'))),
    shipping_tax_refunded: v.optional(
      v.pipe(v.number(), v.description('Shipping tax refunded amount.')),
    ),
    state: v.optional(v.pipe(v.string(), v.description('State.'))),
    status: v.optional(v.pipe(v.string(), v.description('Status.'))),
    status_histories: v.optional(
      v.pipe(
        v.array(SalesDataOrderStatusHistoryInterfaceSchema),
        v.description('Array of status histories.'),
      ),
    ),
    store_currency_code: v.optional(v.pipe(v.string(), v.description('Store currency code.'))),
    store_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Store ID.'))),
    store_name: v.optional(v.pipe(v.string(), v.description('Store name.'))),
    store_to_base_rate: v.optional(v.pipe(v.number(), v.description('Store-to-base rate.'))),
    store_to_order_rate: v.optional(v.pipe(v.number(), v.description('Store-to-order rate.'))),
    subtotal: v.optional(v.pipe(v.number(), v.description('Subtotal.'))),
    subtotal_canceled: v.optional(v.pipe(v.number(), v.description('Subtotal canceled amount.'))),
    subtotal_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Subtotal including tax amount.')),
    ),
    subtotal_invoiced: v.optional(v.pipe(v.number(), v.description('Subtotal invoiced amount.'))),
    subtotal_refunded: v.optional(v.pipe(v.number(), v.description('Subtotal refunded amount.'))),
    tax_amount: v.optional(v.pipe(v.number(), v.description('Tax amount.'))),
    tax_canceled: v.optional(v.pipe(v.number(), v.description('Tax canceled amount.'))),
    tax_invoiced: v.optional(v.pipe(v.number(), v.description('Tax invoiced amount.'))),
    tax_refunded: v.optional(v.pipe(v.number(), v.description('Tax refunded amount.'))),
    total_canceled: v.optional(v.pipe(v.number(), v.description('Total canceled.'))),
    total_due: v.optional(v.pipe(v.number(), v.description('Total due.'))),
    total_invoiced: v.optional(v.pipe(v.number(), v.description('Total invoiced amount.'))),
    total_item_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Total item count.')),
    ),
    total_offline_refunded: v.optional(
      v.pipe(v.number(), v.description('Total offline refunded amount.')),
    ),
    total_online_refunded: v.optional(
      v.pipe(v.number(), v.description('Total online refunded amount.')),
    ),
    total_paid: v.optional(v.pipe(v.number(), v.description('Total paid.'))),
    total_qty_ordered: v.optional(v.pipe(v.number(), v.description('Total quantity ordered.'))),
    total_refunded: v.optional(v.pipe(v.number(), v.description('Total amount refunded.'))),
    updated_at: v.optional(v.pipe(v.string(), v.description('Updated-at timestamp.'))),
    weight: v.optional(v.pipe(v.number(), v.description('Weight.'))),
    x_forwarded_for: v.optional(v.pipe(v.string(), v.description('X-Forwarded-For field value.'))),
  }),
  v.description(
    'Order interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  ),
)

export type SalesDataOrderInterface = v.InferOutput<typeof SalesDataOrderInterfaceSchema>

export const SalesDataInvoiceExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      base_customer_balance_amount: v.number(),
      base_gift_cards_amount: v.number(),
      customer_balance_amount: v.number(),
      gift_cards_amount: v.number(),
      gw_base_price: v.string(),
      gw_base_tax_amount: v.string(),
      gw_card_base_price: v.string(),
      gw_card_base_tax_amount: v.string(),
      gw_card_price: v.string(),
      gw_card_tax_amount: v.string(),
      gw_items_base_price: v.string(),
      gw_items_base_tax_amount: v.string(),
      gw_items_price: v.string(),
      gw_items_tax_amount: v.string(),
      gw_price: v.string(),
      gw_tax_amount: v.string(),
      vertex_tax_calculation_billing_address: SalesDataOrderAddressInterfaceSchema,
      vertex_tax_calculation_order: SalesDataOrderInterfaceSchema,
      vertex_tax_calculation_shipping_address: SalesDataOrderAddressInterfaceSchema,
    }),
  ),
  v.description('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceInterface'),
)

export type SalesDataInvoiceExtensionInterface = v.InferOutput<
  typeof SalesDataInvoiceExtensionInterfaceSchema
>

export const SalesDataInvoiceItemExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      invoice_text_codes: v.array(v.string()),
      tax_codes: v.array(v.string()),
      vertex_tax_codes: v.array(v.string()),
    }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemInterface',
  ),
)

export type SalesDataInvoiceItemExtensionInterface = v.InferOutput<
  typeof SalesDataInvoiceItemExtensionInterfaceSchema
>

export const SalesDataInvoiceItemInterfaceSchema = v.pipe(
  v.object({
    additional_data: v.optional(v.pipe(v.string(), v.description('Additional data.'))),
    base_cost: v.optional(v.pipe(v.number(), v.description('Base cost.'))),
    base_discount_amount: v.optional(v.pipe(v.number(), v.description('Base discount amount.'))),
    base_discount_tax_compensation_amount: v.optional(
      v.pipe(v.number(), v.description('Base discount tax compensation amount.')),
    ),
    base_price: v.optional(v.pipe(v.number(), v.description('Base price.'))),
    base_price_incl_tax: v.optional(v.pipe(v.number(), v.description('Base price including tax.'))),
    base_row_total: v.optional(v.pipe(v.number(), v.description('Base row total.'))),
    base_row_total_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Base row total including tax.')),
    ),
    base_tax_amount: v.optional(v.pipe(v.number(), v.description('Base tax amount.'))),
    description: v.optional(v.pipe(v.string(), v.description('Description.'))),
    discount_amount: v.optional(v.pipe(v.number(), v.description('Discount amount.'))),
    discount_tax_compensation_amount: v.optional(
      v.pipe(v.number(), v.description('Discount tax compensation amount.')),
    ),
    entity_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Invoice item ID.')),
    ),
    extension_attributes: v.optional(SalesDataInvoiceItemExtensionInterfaceSchema),
    name: v.optional(v.pipe(v.string(), v.description('Name.'))),
    order_item_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order item ID.')),
    parent_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Parent ID.'))),
    price: v.optional(v.pipe(v.number(), v.description('Price.'))),
    price_incl_tax: v.optional(v.pipe(v.number(), v.description('Price including tax.'))),
    product_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Product ID.'))),
    qty: v.pipe(v.number(), v.description('Quantity.')),
    row_total: v.optional(v.pipe(v.number(), v.description('Row total.'))),
    row_total_incl_tax: v.optional(v.pipe(v.number(), v.description('Row total including tax.'))),
    sku: v.pipe(v.string(), v.description('SKU.')),
    tax_amount: v.optional(v.pipe(v.number(), v.description('Tax amount.'))),
  }),
  v.description(
    'Invoice item interface. An invoice is a record of the receipt of payment for an order. An invoice item is a purchased item in an invoice.',
  ),
)

export type SalesDataInvoiceItemInterface = v.InferOutput<
  typeof SalesDataInvoiceItemInterfaceSchema
>

export const SalesDataInvoiceInterfaceSchema = v.pipe(
  v.object({
    base_currency_code: v.optional(v.pipe(v.string(), v.description('Base currency code.'))),
    base_discount_amount: v.optional(v.pipe(v.number(), v.description('Base discount amount.'))),
    base_discount_tax_compensation_amount: v.optional(
      v.pipe(v.number(), v.description('Base discount tax compensation amount.')),
    ),
    base_grand_total: v.optional(v.pipe(v.number(), v.description('Base grand total.'))),
    base_shipping_amount: v.optional(v.pipe(v.number(), v.description('Base shipping amount.'))),
    base_shipping_discount_tax_compensation_amnt: v.optional(
      v.pipe(v.number(), v.description('Base shipping discount tax compensation amount.')),
    ),
    base_shipping_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Base shipping including tax.')),
    ),
    base_shipping_tax_amount: v.optional(
      v.pipe(v.number(), v.description('Base shipping tax amount.')),
    ),
    base_subtotal: v.optional(v.pipe(v.number(), v.description('Base subtotal.'))),
    base_subtotal_incl_tax: v.optional(
      v.pipe(v.number(), v.description('Base subtotal including tax.')),
    ),
    base_tax_amount: v.optional(v.pipe(v.number(), v.description('Base tax amount.'))),
    base_to_global_rate: v.optional(v.pipe(v.number(), v.description('Base-to-global rate.'))),
    base_to_order_rate: v.optional(v.pipe(v.number(), v.description('Base-to-order rate.'))),
    base_total_refunded: v.optional(v.pipe(v.number(), v.description('Base total refunded.'))),
    billing_address_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Billing address ID.')),
    ),
    can_void_flag: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Can void flag value.')),
    ),
    comments: v.optional(
      v.pipe(
        v.array(SalesDataInvoiceCommentInterfaceSchema),
        v.description('Array of any invoice comments. Otherwise, null.'),
      ),
    ),
    created_at: v.optional(v.pipe(v.string(), v.description('Created-at timestamp.'))),
    discount_amount: v.optional(v.pipe(v.number(), v.description('Discount amount.'))),
    discount_description: v.optional(v.pipe(v.string(), v.description('Discount description.'))),
    discount_tax_compensation_amount: v.optional(
      v.pipe(v.number(), v.description('Discount tax compensation amount.')),
    ),
    email_sent: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Email-sent flag value.')),
    ),
    entity_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Invoice ID.'))),
    extension_attributes: v.optional(SalesDataInvoiceExtensionInterfaceSchema),
    global_currency_code: v.optional(v.pipe(v.string(), v.description('Global currency code.'))),
    grand_total: v.optional(v.pipe(v.number(), v.description('Grand total.'))),
    increment_id: v.optional(v.pipe(v.string(), v.description('Increment ID.'))),
    is_used_for_refund: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Is-used-for-refund flag value.')),
    ),
    items: v.pipe(
      v.array(SalesDataInvoiceItemInterfaceSchema),
      v.description('Array of invoice items.'),
    ),
    order_currency_code: v.optional(v.pipe(v.string(), v.description('Order currency code.'))),
    order_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')),
    shipping_address_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Shipping address ID.')),
    ),
    shipping_amount: v.optional(v.pipe(v.number(), v.description('Shipping amount.'))),
    shipping_discount_tax_compensation_amount: v.optional(
      v.pipe(v.number(), v.description('Shipping discount tax compensation amount.')),
    ),
    shipping_incl_tax: v.optional(v.pipe(v.number(), v.description('Shipping including tax.'))),
    shipping_tax_amount: v.optional(v.pipe(v.number(), v.description('Shipping tax amount.'))),
    state: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('State.'))),
    store_currency_code: v.optional(v.pipe(v.string(), v.description('Store currency code.'))),
    store_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Store ID.'))),
    store_to_base_rate: v.optional(v.pipe(v.number(), v.description('Store-to-base rate.'))),
    store_to_order_rate: v.optional(v.pipe(v.number(), v.description('Store-to-order rate.'))),
    subtotal: v.optional(v.pipe(v.number(), v.description('Subtotal.'))),
    subtotal_incl_tax: v.optional(v.pipe(v.number(), v.description('Subtotal including tax.'))),
    tax_amount: v.optional(v.pipe(v.number(), v.description('Tax amount.'))),
    total_qty: v.pipe(v.number(), v.description('Total quantity.')),
    transaction_id: v.optional(v.pipe(v.string(), v.description('Transaction ID.'))),
    updated_at: v.optional(v.pipe(v.string(), v.description('Updated-at timestamp.'))),
  }),
  v.description(
    'Invoice interface. An invoice is a record of the receipt of payment for an order.',
  ),
)

export type SalesDataInvoiceInterface = v.InferOutput<typeof SalesDataInvoiceInterfaceSchema>

export const SalesDataInvoiceItemCreationExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemCreationInterface',
  ),
)

export type SalesDataInvoiceItemCreationExtensionInterface = v.InferOutput<
  typeof SalesDataInvoiceItemCreationExtensionInterfaceSchema
>

export const SalesDataInvoiceItemCreationInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(SalesDataInvoiceItemCreationExtensionInterfaceSchema),
    order_item_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order item ID.')),
    qty: v.pipe(v.number(), v.description('Quantity.')),
  }),
  v.description('Input argument for invoice creation Interface InvoiceItemCreationInterface'),
)

export type SalesDataInvoiceItemCreationInterface = v.InferOutput<
  typeof SalesDataInvoiceItemCreationInterfaceSchema
>

export const SalesDataInvoiceSearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(SalesDataInvoiceInterfaceSchema),
      v.description('Array of collection items.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(
    'Invoice search result interface. An invoice is a record of the receipt of payment for an order.',
  ),
)

export type SalesDataInvoiceSearchResultInterface = v.InferOutput<
  typeof SalesDataInvoiceSearchResultInterfaceSchema
>

export const SalesDataOrderItemSearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(SalesDataOrderItemInterfaceSchema),
      v.description('Array of collection items.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(
    'Order item search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  ),
)

export type SalesDataOrderItemSearchResultInterface = v.InferOutput<
  typeof SalesDataOrderItemSearchResultInterfaceSchema
>

export const SalesDataOrderSearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(SalesDataOrderInterfaceSchema),
      v.description('Array of collection items.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(
    'Order search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  ),
)

export type SalesDataOrderSearchResultInterface = v.InferOutput<
  typeof SalesDataOrderSearchResultInterfaceSchema
>

export const SalesDataOrderStatusHistorySearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(SalesDataOrderStatusHistoryInterfaceSchema),
      v.description('Array of collection items.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(
    'Order status history search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  ),
)

export type SalesDataOrderStatusHistorySearchResultInterface = v.InferOutput<
  typeof SalesDataOrderStatusHistorySearchResultInterfaceSchema
>

export const SalesDataShipmentCommentCreationExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentCreationInterface',
  ),
)

export type SalesDataShipmentCommentCreationExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentCommentCreationExtensionInterfaceSchema
>

export const SalesDataShipmentCommentCreationInterfaceSchema = v.pipe(
  v.object({
    comment: v.pipe(v.string(), v.description('Comment.')),
    extension_attributes: v.optional(SalesDataShipmentCommentCreationExtensionInterfaceSchema),
    is_visible_on_front: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Is-visible-on-storefront flag value.'),
    ),
  }),
  v.description('Interface ShipmentCommentCreationInterface'),
)

export type SalesDataShipmentCommentCreationInterface = v.InferOutput<
  typeof SalesDataShipmentCommentCreationInterfaceSchema
>

export const SalesDataShipmentCommentExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentInterface',
  ),
)

export type SalesDataShipmentCommentExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentCommentExtensionInterfaceSchema
>

export const SalesDataShipmentCommentInterfaceSchema = v.pipe(
  v.object({
    comment: v.pipe(v.string(), v.description('Comment.')),
    created_at: v.optional(v.pipe(v.string(), v.description('Created-at timestamp.'))),
    entity_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Invoice ID.'))),
    extension_attributes: v.optional(SalesDataShipmentCommentExtensionInterfaceSchema),
    is_customer_notified: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Is-customer-notified flag value.'),
    ),
    is_visible_on_front: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Is-visible-on-storefront flag value.'),
    ),
    parent_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Parent ID.')),
  }),
  v.description(
    'Shipment comment interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A shipment document can contain comments.',
  ),
)

export type SalesDataShipmentCommentInterface = v.InferOutput<
  typeof SalesDataShipmentCommentInterfaceSchema
>

export const SalesDataShipmentCommentSearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(SalesDataShipmentCommentInterfaceSchema),
      v.description('Array of collection items.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(
    'Shipment comment search result interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A shipment document can contain comments.',
  ),
)

export type SalesDataShipmentCommentSearchResultInterface = v.InferOutput<
  typeof SalesDataShipmentCommentSearchResultInterfaceSchema
>

export const SalesDataShipmentCreationArgumentsExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      ext_location_id: v.string(),
      ext_return_shipment_id: v.string(),
      ext_shipment_id: v.string(),
      ext_tracking_reference: v.string(),
      ext_tracking_url: v.string(),
      shipping_label: v.string(),
    }),
  ),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCreationArgumentsInterface',
  ),
)

export type SalesDataShipmentCreationArgumentsExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataShipmentCreationArgumentsInterfaceSchema = v.pipe(
  v.partial(
    v.object({ extension_attributes: SalesDataShipmentCreationArgumentsExtensionInterfaceSchema }),
  ),
  v.description('Interface for creation arguments for Shipment.'),
)

export type SalesDataShipmentCreationArgumentsInterface = v.InferOutput<
  typeof SalesDataShipmentCreationArgumentsInterfaceSchema
>

export const SalesDataShipmentExtensionInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      ext_location_id: v.string(),
      ext_return_shipment_id: v.string(),
      ext_shipment_id: v.string(),
      ext_tracking_reference: v.string(),
      ext_tracking_url: v.string(),
    }),
  ),
  v.description('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentInterface'),
)

export type SalesDataShipmentExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentExtensionInterfaceSchema
>

export const SalesDataShipmentItemExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemInterface',
  ),
)

export type SalesDataShipmentItemExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentItemExtensionInterfaceSchema
>

export const SalesDataShipmentItemInterfaceSchema = v.pipe(
  v.object({
    additional_data: v.optional(v.pipe(v.string(), v.description('Additional data.'))),
    description: v.optional(v.pipe(v.string(), v.description('Description.'))),
    entity_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Shipment item ID.')),
    ),
    extension_attributes: v.optional(SalesDataShipmentItemExtensionInterfaceSchema),
    name: v.optional(v.pipe(v.string(), v.description('Name.'))),
    order_item_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order item ID.')),
    parent_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Parent ID.'))),
    price: v.optional(v.pipe(v.number(), v.description('Price.'))),
    product_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Product ID.'))),
    qty: v.pipe(v.number(), v.description('Quantity.')),
    row_total: v.optional(v.pipe(v.number(), v.description('Row total.'))),
    sku: v.optional(v.pipe(v.string(), v.description('SKU.'))),
    weight: v.optional(v.pipe(v.number(), v.description('Weight.'))),
  }),
  v.description(
    'Shipment item interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A product is an item in a shipment.',
  ),
)

export type SalesDataShipmentItemInterface = v.InferOutput<
  typeof SalesDataShipmentItemInterfaceSchema
>

export const SalesDataShipmentPackageExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageInterface',
  ),
)

export type SalesDataShipmentPackageExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentPackageExtensionInterfaceSchema
>

export const SalesDataShipmentPackageInterfaceSchema = v.pipe(
  v.partial(v.object({ extension_attributes: SalesDataShipmentPackageExtensionInterfaceSchema })),
  v.description(
    'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  ),
)

export type SalesDataShipmentPackageInterface = v.InferOutput<
  typeof SalesDataShipmentPackageInterfaceSchema
>

export const SalesDataShipmentTrackExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackInterface',
  ),
)

export type SalesDataShipmentTrackExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentTrackExtensionInterfaceSchema
>

export const SalesDataShipmentTrackInterfaceSchema = v.pipe(
  v.object({
    carrier_code: v.pipe(v.string(), v.description('Carrier code.')),
    created_at: v.optional(v.pipe(v.string(), v.description('Created-at timestamp.'))),
    description: v.pipe(v.string(), v.description('Description.')),
    entity_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Shipment package ID.')),
    ),
    extension_attributes: v.optional(SalesDataShipmentTrackExtensionInterfaceSchema),
    order_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The order_id for the shipment package.'),
    ),
    parent_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Parent ID.')),
    qty: v.pipe(v.number(), v.description('Quantity.')),
    title: v.pipe(v.string(), v.description('Title.')),
    track_number: v.pipe(v.string(), v.description('Track number.')),
    updated_at: v.optional(v.pipe(v.string(), v.description('Updated-at timestamp.'))),
    weight: v.pipe(v.number(), v.description('Weight.')),
  }),
  v.description(
    'Shipment track interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. Merchants and customers can track shipments.',
  ),
)

export type SalesDataShipmentTrackInterface = v.InferOutput<
  typeof SalesDataShipmentTrackInterfaceSchema
>

export const SalesDataShipmentInterfaceSchema = v.pipe(
  v.object({
    billing_address_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Billing address ID.')),
    ),
    comments: v.pipe(
      v.array(SalesDataShipmentCommentInterfaceSchema),
      v.description('Array of comments.'),
    ),
    created_at: v.optional(v.pipe(v.string(), v.description('Created-at timestamp.'))),
    customer_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer ID.'))),
    email_sent: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Email-sent flag value.')),
    ),
    entity_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Shipment ID.'))),
    extension_attributes: v.optional(SalesDataShipmentExtensionInterfaceSchema),
    increment_id: v.optional(v.pipe(v.string(), v.description('Increment ID.'))),
    items: v.pipe(v.array(SalesDataShipmentItemInterfaceSchema), v.description('Array of items.')),
    order_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')),
    packages: v.optional(
      v.pipe(
        v.array(SalesDataShipmentPackageInterfaceSchema),
        v.description('Array of packages, if any. Otherwise, null.'),
      ),
    ),
    shipment_status: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Shipment status.')),
    ),
    shipping_address_id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Shipping address ID.')),
    ),
    shipping_label: v.optional(v.pipe(v.string(), v.description('Shipping label.'))),
    store_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Store ID.'))),
    total_qty: v.optional(v.pipe(v.number(), v.description('Total quantity.'))),
    total_weight: v.optional(v.pipe(v.number(), v.description('Total weight.'))),
    tracks: v.pipe(
      v.array(SalesDataShipmentTrackInterfaceSchema),
      v.description('Array of tracks.'),
    ),
    updated_at: v.optional(v.pipe(v.string(), v.description('Updated-at timestamp.'))),
  }),
  v.description(
    'Shipment interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  ),
)

export type SalesDataShipmentInterface = v.InferOutput<typeof SalesDataShipmentInterfaceSchema>

export const SalesDataShipmentItemCreationExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemCreationInterface',
  ),
)

export type SalesDataShipmentItemCreationExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentItemCreationExtensionInterfaceSchema
>

export const SalesDataShipmentItemCreationInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(SalesDataShipmentItemCreationExtensionInterfaceSchema),
    order_item_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order item ID.')),
    qty: v.pipe(v.number(), v.description('Quantity.')),
  }),
  v.description(
    'Input argument for shipment item creation Interface ShipmentItemCreationInterface',
  ),
)

export type SalesDataShipmentItemCreationInterface = v.InferOutput<
  typeof SalesDataShipmentItemCreationInterfaceSchema
>

export const SalesDataShipmentPackageCreationExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageCreationInterface',
  ),
)

export type SalesDataShipmentPackageCreationExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentPackageCreationExtensionInterfaceSchema
>

export const SalesDataShipmentPackageCreationInterfaceSchema = v.pipe(
  v.partial(
    v.object({ extension_attributes: SalesDataShipmentPackageCreationExtensionInterfaceSchema }),
  ),
  v.description(
    'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  ),
)

export type SalesDataShipmentPackageCreationInterface = v.InferOutput<
  typeof SalesDataShipmentPackageCreationInterfaceSchema
>

export const SalesDataShipmentSearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(SalesDataShipmentInterfaceSchema),
      v.description('Array of collection items.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(
    'Shipment search result interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  ),
)

export type SalesDataShipmentSearchResultInterface = v.InferOutput<
  typeof SalesDataShipmentSearchResultInterfaceSchema
>

export const SalesDataShipmentTrackCreationExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackCreationInterface',
  ),
)

export type SalesDataShipmentTrackCreationExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentTrackCreationExtensionInterfaceSchema
>

export const SalesDataShipmentTrackCreationInterfaceSchema = v.pipe(
  v.object({
    carrier_code: v.pipe(v.string(), v.description('Carrier code.')),
    extension_attributes: v.optional(SalesDataShipmentTrackCreationExtensionInterfaceSchema),
    title: v.pipe(v.string(), v.description('Title.')),
    track_number: v.pipe(v.string(), v.description('Track number.')),
  }),
  v.description('Shipment Track Creation interface.'),
)

export type SalesDataShipmentTrackCreationInterface = v.InferOutput<
  typeof SalesDataShipmentTrackCreationInterfaceSchema
>

export const SalesDataTransactionExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TransactionInterface',
  ),
)

export type SalesDataTransactionExtensionInterface = v.InferOutput<
  typeof SalesDataTransactionExtensionInterfaceSchema
>

type SalesDataTransactionInterfaceType = {
  additional_information?: string[] | undefined
  child_transactions: SalesDataTransactionInterfaceType[]
  created_at: string
  extension_attributes?:
    | v.InferOutput<typeof SalesDataTransactionExtensionInterfaceSchema>
    | undefined
  is_closed: number
  order_id: number
  parent_id?: number | undefined
  parent_txn_id: string
  payment_id: number
  transaction_id: number
  txn_id: string
  txn_type: string
}

export const SalesDataTransactionInterfaceSchema: v.GenericSchema<SalesDataTransactionInterfaceType> =
  v.pipe(
    v.object({
      additional_information: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Array of additional information. Otherwise, null.'),
        ),
      ),
      child_transactions: v.pipe(
        v.array(v.lazy(() => SalesDataTransactionInterfaceSchema)),
        v.description('Array of child transactions.'),
      ),
      created_at: v.pipe(v.string(), v.description('Created-at timestamp.')),
      extension_attributes: v.optional(SalesDataTransactionExtensionInterfaceSchema),
      is_closed: v.pipe(v.pipe(v.number(), v.integer()), v.description('Is-closed flag value.')),
      order_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')),
      parent_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The parent ID for the transaction. Otherwise, null.'),
        ),
      ),
      parent_txn_id: v.pipe(v.string(), v.description('Parent transaction business ID.')),
      payment_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Payment ID.')),
      transaction_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Transaction ID.')),
      txn_id: v.pipe(v.string(), v.description('Transaction business ID.')),
      txn_type: v.pipe(v.string(), v.description('Transaction type.')),
    }),
    v.description(
      'Transaction interface. A transaction is an interaction between a merchant and a customer such as a purchase, a credit, a refund, and so on.',
    ),
  )

export type SalesDataTransactionInterface = v.InferOutput<
  typeof SalesDataTransactionInterfaceSchema
>

export const SalesDataTransactionSearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(SalesDataTransactionInterfaceSchema),
      v.description('Array of collection items.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(
    'Transaction search result interface. A transaction is an interaction between a merchant and a customer such as a purchase, a credit, a refund, and so on.',
  ),
)

export type SalesDataTransactionSearchResultInterface = v.InferOutput<
  typeof SalesDataTransactionSearchResultInterfaceSchema
>

export const SalesRuleDataConditionExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\ConditionInterface',
  ),
)

export type SalesRuleDataConditionExtensionInterface = v.InferOutput<
  typeof SalesRuleDataConditionExtensionInterfaceSchema
>

type SalesRuleDataConditionInterfaceType = {
  aggregator_type?: string | undefined
  attribute_name?: string | undefined
  condition_type: string
  conditions?: SalesRuleDataConditionInterfaceType[] | undefined
  extension_attributes?:
    | v.InferOutput<typeof SalesRuleDataConditionExtensionInterfaceSchema>
    | undefined
  operator: string
  value: string
}

export const SalesRuleDataConditionInterfaceSchema: v.GenericSchema<SalesRuleDataConditionInterfaceType> =
  v.pipe(
    v.object({
      aggregator_type: v.optional(v.pipe(v.string(), v.description('The aggregator type'))),
      attribute_name: v.optional(
        v.pipe(v.string(), v.description('The attribute name of the condition')),
      ),
      condition_type: v.pipe(v.string(), v.description('Condition type')),
      conditions: v.optional(
        v.pipe(
          v.array(v.lazy(() => SalesRuleDataConditionInterfaceSchema)),
          v.description('List of conditions'),
        ),
      ),
      extension_attributes: v.optional(SalesRuleDataConditionExtensionInterfaceSchema),
      operator: v.pipe(v.string(), v.description('The operator of the condition')),
      value: v.pipe(v.string(), v.description('The value of the condition')),
    }),
    v.description('Interface ConditionInterface'),
  )

export type SalesRuleDataConditionInterface = v.InferOutput<
  typeof SalesRuleDataConditionInterfaceSchema
>

export const SalesRuleDataCouponExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponInterface',
  ),
)

export type SalesRuleDataCouponExtensionInterface = v.InferOutput<
  typeof SalesRuleDataCouponExtensionInterfaceSchema
>

export const SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponGenerationSpecInterface',
  ),
)

export type SalesRuleDataCouponGenerationSpecExtensionInterface = v.InferOutput<
  typeof SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema
>

export const SalesRuleDataCouponGenerationSpecInterfaceSchema = v.pipe(
  v.object({
    delimiter: v.optional(v.pipe(v.string(), v.description('The delimiter'))),
    delimiter_at_every: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The spacing where the delimiter should exist'),
      ),
    ),
    extension_attributes: v.optional(SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema),
    format: v.pipe(v.string(), v.description('Format of generated coupon code')),
    length: v.pipe(v.pipe(v.number(), v.integer()), v.description('Length of coupon code')),
    prefix: v.optional(v.pipe(v.string(), v.description('The prefix'))),
    quantity: v.pipe(v.pipe(v.number(), v.integer()), v.description('Of coupons to generate')),
    rule_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the rule associated with the coupon'),
    ),
    suffix: v.optional(v.pipe(v.string(), v.description('The suffix'))),
  }),
  v.description('CouponGenerationSpecInterface'),
)

export type SalesRuleDataCouponGenerationSpecInterface = v.InferOutput<
  typeof SalesRuleDataCouponGenerationSpecInterfaceSchema
>

export const SalesRuleDataCouponInterfaceSchema = v.pipe(
  v.object({
    code: v.optional(v.pipe(v.string(), v.description('Coupon code'))),
    coupon_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Coupon id'))),
    created_at: v.optional(v.pipe(v.string(), v.description('When the coupon is created'))),
    expiration_date: v.optional(v.pipe(v.string(), v.description('Expiration date'))),
    extension_attributes: v.optional(SalesRuleDataCouponExtensionInterfaceSchema),
    is_primary: v.pipe(
      v.boolean(),
      v.description("The coupon is primary coupon for the rule that it's associated with"),
    ),
    rule_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the rule associated with the coupon'),
    ),
    times_used: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of times the coupon has been used'),
    ),
    type: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Of coupon'))),
    usage_limit: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Usage limit'))),
    usage_per_customer: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Usage limit per customer')),
    ),
  }),
  v.description('Interface CouponInterface'),
)

export type SalesRuleDataCouponInterface = v.InferOutput<typeof SalesRuleDataCouponInterfaceSchema>

export const SalesRuleDataCouponMassDeleteResultInterfaceSchema = v.pipe(
  v.object({
    failed_items: v.pipe(v.array(v.string()), v.description('List of failed items.')),
    missing_items: v.pipe(v.array(v.string()), v.description('List of missing items.')),
  }),
  v.description('Coupon mass delete results interface.'),
)

export type SalesRuleDataCouponMassDeleteResultInterface = v.InferOutput<
  typeof SalesRuleDataCouponMassDeleteResultInterfaceSchema
>

export const SalesRuleDataCouponSearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(SalesRuleDataCouponInterfaceSchema), v.description('Rules.')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(''),
)

export type SalesRuleDataCouponSearchResultInterface = v.InferOutput<
  typeof SalesRuleDataCouponSearchResultInterfaceSchema
>

export const SalesRuleDataRuleExtensionInterfaceSchema = v.pipe(
  v.partial(v.object({ reward_points_delta: v.pipe(v.number(), v.integer()) })),
  v.description('ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleInterface'),
)

export type SalesRuleDataRuleExtensionInterface = v.InferOutput<
  typeof SalesRuleDataRuleExtensionInterfaceSchema
>

export const SalesRuleDataRuleLabelExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleLabelInterface',
  ),
)

export type SalesRuleDataRuleLabelExtensionInterface = v.InferOutput<
  typeof SalesRuleDataRuleLabelExtensionInterfaceSchema
>

export const SalesRuleDataRuleLabelInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(SalesRuleDataRuleLabelExtensionInterfaceSchema),
    store_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('StoreId')),
    store_label: v.pipe(v.string(), v.description('The label for the store')),
  }),
  v.description('Interface RuleLabelInterface'),
)

export type SalesRuleDataRuleLabelInterface = v.InferOutput<
  typeof SalesRuleDataRuleLabelInterfaceSchema
>

export const SalesRuleDataRuleInterfaceSchema = v.pipe(
  v.object({
    action_condition: v.optional(SalesRuleDataConditionInterfaceSchema),
    apply_to_shipping: v.pipe(v.boolean(), v.description('The rule applies to shipping')),
    condition: v.optional(SalesRuleDataConditionInterfaceSchema),
    coupon_type: v.pipe(v.string(), v.description('Coupon type')),
    customer_group_ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('Ids of customer groups that the rule applies to'),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Description'))),
    discount_amount: v.pipe(v.number(), v.description('Discount amount')),
    discount_qty: v.optional(v.pipe(v.number(), v.description('Maximum qty discount is applied'))),
    discount_step: v.pipe(v.pipe(v.number(), v.integer()), v.description('Discount step')),
    extension_attributes: v.optional(SalesRuleDataRuleExtensionInterfaceSchema),
    from_date: v.optional(
      v.pipe(v.string(), v.description('The start date when the coupon is active')),
    ),
    is_active: v.pipe(v.boolean(), v.description('The coupon is active')),
    is_advanced: v.pipe(v.boolean(), v.description('Is this field needed')),
    is_rss: v.pipe(v.boolean(), v.description('Whether the rule is in RSS')),
    name: v.optional(v.pipe(v.string(), v.description('Rule name'))),
    product_ids: v.optional(
      v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('Product ids')),
    ),
    rule_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Rule id'))),
    simple_action: v.optional(v.pipe(v.string(), v.description('Simple action of the rule'))),
    simple_free_shipping: v.optional(v.pipe(v.string(), v.description('To grant free shipping'))),
    sort_order: v.pipe(v.pipe(v.number(), v.integer()), v.description('Sort order')),
    stop_rules_processing: v.pipe(v.boolean(), v.description('To stop rule processing')),
    store_labels: v.optional(
      v.pipe(v.array(SalesRuleDataRuleLabelInterfaceSchema), v.description('Display label')),
    ),
    times_used: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('How many times the rule has been used'),
    ),
    to_date: v.optional(
      v.pipe(v.string(), v.description('The end date when the coupon is active')),
    ),
    use_auto_generation: v.pipe(v.boolean(), v.description('To auto generate coupon')),
    uses_per_coupon: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Limit of uses per coupon'),
    ),
    uses_per_customer: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of uses per customer'),
    ),
    website_ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('A list of websites the rule applies to'),
    ),
  }),
  v.description('Interface RuleInterface'),
)

export type SalesRuleDataRuleInterface = v.InferOutput<typeof SalesRuleDataRuleInterfaceSchema>

export const SalesRuleDataRuleSearchResultInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(SalesRuleDataRuleInterfaceSchema), v.description('Rules.')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description(''),
)

export type SalesRuleDataRuleSearchResultInterface = v.InferOutput<
  typeof SalesRuleDataRuleSearchResultInterfaceSchema
>

export const SharedCatalogDataSharedCatalogInterfaceSchema = v.pipe(
  v.object({
    created_at: v.pipe(v.string(), v.description('Created time for Shared Catalog.')),
    created_by: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Admin id for Shared Catalog.'),
    ),
    customer_group_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer Group Id.')),
    description: v.pipe(v.string(), v.description('Shared Catalog description.')),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('ID.'))),
    name: v.pipe(v.string(), v.description('Shared Catalog name.')),
    store_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Store id for Shared Catalog.'),
    ),
    tax_class_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tax class id.')),
    type: v.pipe(v.pipe(v.number(), v.integer()), v.description('Shared Catalog type.')),
  }),
  v.description('SharedCatalogInterface interface.'),
)

export type SharedCatalogDataSharedCatalogInterface = v.InferOutput<
  typeof SharedCatalogDataSharedCatalogInterfaceSchema
>

export const SharedCatalogDataSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(SharedCatalogDataSharedCatalogInterfaceSchema),
      v.description('Shared Catalog list.'),
    ),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface for Shared Catalog search results.'),
)

export type SharedCatalogDataSearchResultsInterface = v.InferOutput<
  typeof SharedCatalogDataSearchResultsInterfaceSchema
>

export const StoreDataGroupExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\GroupInterface'),
)

export type StoreDataGroupExtensionInterface = v.InferOutput<
  typeof StoreDataGroupExtensionInterfaceSchema
>

export const StoreDataGroupInterfaceSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('Group code.')),
    default_store_id: v.pipe(v.number(), v.integer()),
    extension_attributes: v.optional(StoreDataGroupExtensionInterfaceSchema),
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    root_category_id: v.pipe(v.number(), v.integer()),
    website_id: v.pipe(v.number(), v.integer()),
  }),
  v.description('Group interface'),
)

export type StoreDataGroupInterface = v.InferOutput<typeof StoreDataGroupInterfaceSchema>

export const StoreDataStoreConfigExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreConfigInterface',
  ),
)

export type StoreDataStoreConfigExtensionInterface = v.InferOutput<
  typeof StoreDataStoreConfigExtensionInterfaceSchema
>

export const StoreDataStoreConfigInterfaceSchema = v.pipe(
  v.object({
    base_currency_code: v.pipe(v.string(), v.description('Base currency code')),
    base_link_url: v.pipe(v.string(), v.description('Base link URL for the store')),
    base_media_url: v.pipe(v.string(), v.description('Base media URL for the store')),
    base_static_url: v.pipe(v.string(), v.description('Base static URL for the store')),
    base_url: v.pipe(v.string(), v.description('Base URL for the store')),
    code: v.pipe(v.string(), v.description('Store code')),
    default_display_currency_code: v.pipe(
      v.string(),
      v.description('Default display currency code'),
    ),
    extension_attributes: v.optional(StoreDataStoreConfigExtensionInterfaceSchema),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Store id')),
    locale: v.pipe(v.string(), v.description('Store locale')),
    secure_base_link_url: v.pipe(v.string(), v.description('Secure base link URL for the store')),
    secure_base_media_url: v.pipe(v.string(), v.description('Secure base media URL for the store')),
    secure_base_static_url: v.pipe(
      v.string(),
      v.description('Secure base static URL for the store'),
    ),
    secure_base_url: v.pipe(v.string(), v.description('Secure base URL for the store')),
    timezone: v.pipe(v.string(), v.description('Timezone of the store')),
    website_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Website id of the store')),
    weight_unit: v.pipe(v.string(), v.description('The unit of weight')),
  }),
  v.description('StoreConfig interface'),
)

export type StoreDataStoreConfigInterface = v.InferOutput<
  typeof StoreDataStoreConfigInterfaceSchema
>

export const StoreDataStoreExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreInterface'),
)

export type StoreDataStoreExtensionInterface = v.InferOutput<
  typeof StoreDataStoreExtensionInterfaceSchema
>

export const StoreDataStoreInterfaceSchema = v.pipe(
  v.object({
    code: v.string(),
    extension_attributes: v.optional(StoreDataStoreExtensionInterfaceSchema),
    id: v.pipe(v.number(), v.integer()),
    name: v.pipe(v.string(), v.description('Store name')),
    store_group_id: v.pipe(v.number(), v.integer()),
    website_id: v.pipe(v.number(), v.integer()),
  }),
  v.description('Store interface'),
)

export type StoreDataStoreInterface = v.InferOutput<typeof StoreDataStoreInterfaceSchema>

export const StoreDataWebsiteExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\WebsiteInterface'),
)

export type StoreDataWebsiteExtensionInterface = v.InferOutput<
  typeof StoreDataWebsiteExtensionInterfaceSchema
>

export const StoreDataWebsiteInterfaceSchema = v.pipe(
  v.object({
    code: v.string(),
    default_group_id: v.pipe(v.number(), v.integer()),
    extension_attributes: v.optional(StoreDataWebsiteExtensionInterfaceSchema),
    id: v.pipe(v.number(), v.integer()),
    name: v.pipe(v.string(), v.description('Website name')),
  }),
  v.description('Website interface'),
)

export type StoreDataWebsiteInterface = v.InferOutput<typeof StoreDataWebsiteInterfaceSchema>

export const TaxDataTaxClassExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxClassInterface'),
)

export type TaxDataTaxClassExtensionInterface = v.InferOutput<
  typeof TaxDataTaxClassExtensionInterfaceSchema
>

export const TaxDataTaxClassInterfaceSchema = v.pipe(
  v.object({
    class_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Tax class ID.'))),
    class_name: v.pipe(v.string(), v.description('Tax class name.')),
    class_type: v.pipe(v.string(), v.description('Tax class type.')),
    extension_attributes: v.optional(TaxDataTaxClassExtensionInterfaceSchema),
  }),
  v.description('Tax class interface.'),
)

export type TaxDataTaxClassInterface = v.InferOutput<typeof TaxDataTaxClassInterfaceSchema>

export const TaxDataTaxClassSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(TaxDataTaxClassInterfaceSchema), v.description('Items')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface for tax class search results.'),
)

export type TaxDataTaxClassSearchResultsInterface = v.InferOutput<
  typeof TaxDataTaxClassSearchResultsInterfaceSchema
>

export const TaxDataTaxRateExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateInterface'),
)

export type TaxDataTaxRateExtensionInterface = v.InferOutput<
  typeof TaxDataTaxRateExtensionInterfaceSchema
>

export const TaxDataTaxRateTitleExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description(
    'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateTitleInterface',
  ),
)

export type TaxDataTaxRateTitleExtensionInterface = v.InferOutput<
  typeof TaxDataTaxRateTitleExtensionInterfaceSchema
>

export const TaxDataTaxRateTitleInterfaceSchema = v.pipe(
  v.object({
    extension_attributes: v.optional(TaxDataTaxRateTitleExtensionInterfaceSchema),
    store_id: v.pipe(v.string(), v.description('Store id')),
    value: v.pipe(v.string(), v.description('Title value')),
  }),
  v.description('Tax rate title interface.'),
)

export type TaxDataTaxRateTitleInterface = v.InferOutput<typeof TaxDataTaxRateTitleInterfaceSchema>

export const TaxDataTaxRateInterfaceSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('Tax rate code')),
    extension_attributes: v.optional(TaxDataTaxRateExtensionInterfaceSchema),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Id'))),
    rate: v.pipe(v.number(), v.description('Tax rate in percentage')),
    region_name: v.optional(v.pipe(v.string(), v.description('Region name'))),
    tax_country_id: v.pipe(v.string(), v.description('Country id')),
    tax_postcode: v.optional(v.pipe(v.string(), v.description('Postcode'))),
    tax_region_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Region id'))),
    titles: v.optional(
      v.pipe(v.array(TaxDataTaxRateTitleInterfaceSchema), v.description('Tax rate titles')),
    ),
    zip_from: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Zip range from'))),
    zip_is_range: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Zip is range')),
    ),
    zip_to: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Zip range to'))),
  }),
  v.description('Tax rate interface.'),
)

export type TaxDataTaxRateInterface = v.InferOutput<typeof TaxDataTaxRateInterfaceSchema>

export const TaxDataTaxRateSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(TaxDataTaxRateInterfaceSchema), v.description('Items')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface for tax rate search results.'),
)

export type TaxDataTaxRateSearchResultsInterface = v.InferOutput<
  typeof TaxDataTaxRateSearchResultsInterfaceSchema
>

export const TaxDataTaxRuleExtensionInterfaceSchema = v.pipe(
  v.object({}),
  v.description('ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRuleInterface'),
)

export type TaxDataTaxRuleExtensionInterface = v.InferOutput<
  typeof TaxDataTaxRuleExtensionInterfaceSchema
>

export const TaxDataTaxRuleInterfaceSchema = v.pipe(
  v.object({
    calculate_subtotal: v.optional(v.pipe(v.boolean(), v.description('Calculate subtotal.'))),
    code: v.pipe(v.string(), v.description('Tax rule code')),
    customer_tax_class_ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('Customer tax class id'),
    ),
    extension_attributes: v.optional(TaxDataTaxRuleExtensionInterfaceSchema),
    id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Id'))),
    position: v.pipe(v.pipe(v.number(), v.integer()), v.description('Sort order.')),
    priority: v.pipe(v.pipe(v.number(), v.integer()), v.description('Priority')),
    product_tax_class_ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('Product tax class id'),
    ),
    tax_rate_ids: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('Tax rate ids')),
  }),
  v.description('Tax rule interface.'),
)

export type TaxDataTaxRuleInterface = v.InferOutput<typeof TaxDataTaxRuleInterfaceSchema>

export const TaxDataTaxRuleSearchResultsInterfaceSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(TaxDataTaxRuleInterfaceSchema), v.description('Items')),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
  }),
  v.description('Interface for tax rule search results.'),
)

export type TaxDataTaxRuleSearchResultsInterface = v.InferOutput<
  typeof TaxDataTaxRuleSearchResultsInterfaceSchema
>

export const TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema = v.pipe(
  v.object({
    city: v.string(),
    collection_point_id: v.string(),
    country: v.string(),
    entity_id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    opening_hours: v.array(v.string()),
    postcode: v.string(),
    recipient_address_id: v.pipe(v.number(), v.integer()),
    region: v.string(),
    selected: v.boolean(),
    shipping_experiences: v.array(v.string()),
    street: v.array(v.string()),
  }),
  v.description('Temando Quote Collection Point Interface – Checkout/Quoting'),
)

export type TemandoShippingDataCollectionPointQuoteCollectionPointInterface = v.InferOutput<
  typeof TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema
>

export const TemandoShippingDataCollectionPointSearchRequestInterfaceSchema = v.pipe(
  v.object({
    country_id: v.string(),
    pending: v.boolean(),
    postcode: v.string(),
    shipping_address_id: v.pipe(v.number(), v.integer()),
  }),
  v.description('Temando Collection Point Search Request Interface'),
)

export type TemandoShippingDataCollectionPointSearchRequestInterface = v.InferOutput<
  typeof TemandoShippingDataCollectionPointSearchRequestInterfaceSchema
>

export const AmazonPaymentAddressManagementV1GetBillingAddressPutAmazonpaymentaddressmanagementv1getbillingaddressputbodyRequestBody =
  {
    content: {
      'application/json': { schema: v.object({ addressConsentToken: v.string() }) },
      'application/xml': { schema: v.object({ addressConsentToken: v.string() }) },
    },
  }
export const BundleProductLinkManagementV1SaveChildPutBundleproductlinkmanagementv1savechildputbodyRequestBody =
  {
    content: {
      'application/json': { schema: v.object({ linkedProduct: BundleDataLinkInterfaceSchema }) },
      'application/xml': { schema: v.object({ linkedProduct: BundleDataLinkInterfaceSchema }) },
    },
  }
export const BundleProductOptionManagementV1SavePostBundleproductoptionmanagementv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: v.object({ option: BundleDataOptionInterfaceSchema }) },
      'application/xml': { schema: v.object({ option: BundleDataOptionInterfaceSchema }) },
    },
  }
export const CatalogBasePriceStorageV1GetPostCatalogbasepricestoragev1getpostbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ skus: v.array(v.string()) }) },
    'application/xml': { schema: v.object({ skus: v.array(v.string()) }) },
  },
}
export const CatalogCategoryLinkRepositoryV1SavePostCatalogcategorylinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
      },
      'application/xml': {
        schema: v.object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
      },
    },
  }
export const CatalogCategoryRepositoryV1SavePostCatalogcategoryrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: v.object({ category: CatalogDataCategoryInterfaceSchema }) },
      'application/xml': { schema: v.object({ category: CatalogDataCategoryInterfaceSchema }) },
    },
  }
export const CatalogProductAttributeGroupRepositoryV1SavePostCatalogproductattributegrouprepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: v.object({ group: EavDataAttributeGroupInterfaceSchema }) },
      'application/xml': { schema: v.object({ group: EavDataAttributeGroupInterfaceSchema }) },
    },
  }
export const CatalogProductAttributeMediaGalleryManagementV1CreatePostCatalogproductattributemediagallerymanagementv1createpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
      },
      'application/xml': {
        schema: v.object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
      },
    },
  }
export const CatalogProductAttributeRepositoryV1SavePostCatalogproductattributerepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ attribute: CatalogDataProductAttributeInterfaceSchema }),
      },
      'application/xml': {
        schema: v.object({ attribute: CatalogDataProductAttributeInterfaceSchema }),
      },
    },
  }
export const CatalogProductCustomOptionRepositoryV1SavePostCatalogproductcustomoptionrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ option: CatalogDataProductCustomOptionInterfaceSchema }),
      },
      'application/xml': {
        schema: v.object({ option: CatalogDataProductCustomOptionInterfaceSchema }),
      },
    },
  }
export const CatalogProductRepositoryV1SavePostCatalogproductrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: v.object({
        product: CatalogDataProductInterfaceSchema,
        saveOptions: v.optional(v.boolean()),
      }),
    },
    'application/xml': {
      schema: v.object({
        product: CatalogDataProductInterfaceSchema,
        saveOptions: v.optional(v.boolean()),
      }),
    },
  },
}
export const CatalogProductWebsiteLinkRepositoryV1SavePostCatalogproductwebsitelinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
      },
      'application/xml': {
        schema: v.object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
      },
    },
  }
export const CatalogSpecialPriceStorageV1UpdatePostCatalogspecialpricestoragev1updatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ prices: v.array(CatalogDataSpecialPriceInterfaceSchema) }),
      },
      'application/xml': {
        schema: v.object({ prices: v.array(CatalogDataSpecialPriceInterfaceSchema) }),
      },
    },
  }
export const CatalogTierPriceStorageV1UpdatePostCatalogtierpricestoragev1updatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) }),
      },
      'application/xml': {
        schema: v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) }),
      },
    },
  }
export const CheckoutGuestPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutguestpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({
          billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
          email: v.string(),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      },
      'application/xml': {
        schema: v.object({
          billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
          email: v.string(),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      },
    },
  }
export const CheckoutPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({
          billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      },
      'application/xml': {
        schema: v.object({
          billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      },
    },
  }
export const CheckoutShippingInformationManagementV1SaveAddressInformationPostCheckoutshippinginformationmanagementv1saveaddressinformationpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
      },
      'application/xml': {
        schema: v.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
      },
    },
  }
export const CheckoutTotalsInformationManagementV1CalculatePostCheckouttotalsinformationmanagementv1calculatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
      },
      'application/xml': {
        schema: v.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
      },
    },
  }
export const CmsBlockRepositoryV1SavePostCmsblockrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ block: CmsDataBlockInterfaceSchema }) },
    'application/xml': { schema: v.object({ block: CmsDataBlockInterfaceSchema }) },
  },
}
export const CmsPageRepositoryV1SavePostCmspagerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ page: CmsDataPageInterfaceSchema }) },
    'application/xml': { schema: v.object({ page: CmsDataPageInterfaceSchema }) },
  },
}
export const CompanyCompanyRepositoryV1SavePostCompanycompanyrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ company: CompanyDataCompanyInterfaceSchema }) },
    'application/xml': { schema: v.object({ company: CompanyDataCompanyInterfaceSchema }) },
  },
}
export const CompanyCreditCreditBalanceManagementV1DecreasePostCompanycreditcreditbalancemanagementv1decreasepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({
          comment: v.optional(v.pipe(v.string(), v.description('[optional]'))),
          currency: v.string(),
          operationType: v.pipe(v.number(), v.integer()),
          options: v.optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
          value: v.number(),
        }),
      },
      'application/xml': {
        schema: v.object({
          comment: v.optional(v.pipe(v.string(), v.description('[optional]'))),
          currency: v.string(),
          operationType: v.pipe(v.number(), v.integer()),
          options: v.optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
          value: v.number(),
        }),
      },
    },
  }
export const CompanyRoleRepositoryV1SavePostCompanyrolerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ role: CompanyDataRoleInterfaceSchema }) },
    'application/xml': { schema: v.object({ role: CompanyDataRoleInterfaceSchema }) },
  },
}
export const CompanyTeamRepositoryV1CreatePostCompanyteamrepositoryv1createpostbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ team: CompanyDataTeamInterfaceSchema }) },
    'application/xml': { schema: v.object({ team: CompanyDataTeamInterfaceSchema }) },
  },
}
export const ConfigurableProductOptionRepositoryV1SavePostConfigurableproductoptionrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ option: ConfigurableProductDataOptionInterfaceSchema }),
      },
      'application/xml': {
        schema: v.object({ option: ConfigurableProductDataOptionInterfaceSchema }),
      },
    },
  }
export const CustomerAccountManagementV1ActivateByIdPutCustomeraccountmanagementv1activatebyidputbodyRequestBody =
  {
    content: {
      'application/json': { schema: v.object({ confirmationKey: v.string() }) },
      'application/xml': { schema: v.object({ confirmationKey: v.string() }) },
    },
  }
export const CustomerCustomerRepositoryV1SavePutCustomercustomerrepositoryv1saveputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({
          customer: CustomerDataCustomerInterfaceSchema,
          passwordHash: v.optional(v.string()),
        }),
      },
      'application/xml': {
        schema: v.object({
          customer: CustomerDataCustomerInterfaceSchema,
          passwordHash: v.optional(v.string()),
        }),
      },
    },
  }
export const CustomerGroupRepositoryV1SavePostCustomergrouprepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ group: CustomerDataGroupInterfaceSchema }) },
    'application/xml': { schema: v.object({ group: CustomerDataGroupInterfaceSchema }) },
  },
}
export const DownloadableLinkRepositoryV1SavePostDownloadablelinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({
          isGlobalScopeContent: v.optional(v.boolean()),
          link: DownloadableDataLinkInterfaceSchema,
        }),
      },
      'application/xml': {
        schema: v.object({
          isGlobalScopeContent: v.optional(v.boolean()),
          link: DownloadableDataLinkInterfaceSchema,
        }),
      },
    },
  }
export const DownloadableSampleRepositoryV1SavePostDownloadablesamplerepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({
          isGlobalScopeContent: v.optional(v.boolean()),
          sample: DownloadableDataSampleInterfaceSchema,
        }),
      },
      'application/xml': {
        schema: v.object({
          isGlobalScopeContent: v.optional(v.boolean()),
          sample: DownloadableDataSampleInterfaceSchema,
        }),
      },
    },
  }
export const EavAttributeSetRepositoryV1SavePutEavattributesetrepositoryv1saveputbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ attributeSet: EavDataAttributeSetInterfaceSchema }) },
    'application/xml': { schema: v.object({ attributeSet: EavDataAttributeSetInterfaceSchema }) },
  },
}
export const GiftCardAccountGuestGiftCardAccountManagementV1AddGiftCardPostGiftcardaccountguestgiftcardaccountmanagementv1addgiftcardpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({
          giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
        }),
      },
      'application/xml': {
        schema: v.object({
          giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
        }),
      },
    },
  }
export const GiftMessageCartRepositoryV1SavePostGiftmessagecartrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
      },
      'application/xml': {
        schema: v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
      },
    },
  }
export const GiftRegistryShippingMethodManagementV1EstimateByRegistryIdPostGiftregistryshippingmethodmanagementv1estimatebyregistryidpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({
          registryId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The estimate registry id'),
          ),
        }),
      },
      'application/xml': {
        schema: v.object({
          registryId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The estimate registry id'),
          ),
        }),
      },
    },
  }
export const GiftWrappingWrappingRepositoryV1SavePostGiftwrappingwrappingrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({
          data: GiftWrappingDataWrappingInterfaceSchema,
          storeId: v.optional(v.pipe(v.number(), v.integer())),
        }),
      },
      'application/xml': {
        schema: v.object({
          data: GiftWrappingDataWrappingInterfaceSchema,
          storeId: v.optional(v.pipe(v.number(), v.integer())),
        }),
      },
    },
  }
export const IntegrationAdminTokenServiceV1CreateAdminAccessTokenPostIntegrationadmintokenservicev1createadminaccesstokenpostbodyRequestBody =
  {
    content: {
      'application/json': { schema: v.object({ password: v.string(), username: v.string() }) },
      'application/xml': { schema: v.object({ password: v.string(), username: v.string() }) },
    },
  }
export const QuoteBillingAddressManagementV1AssignPostQuotebillingaddressmanagementv1assignpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({
          address: QuoteDataAddressInterfaceSchema,
          useForShipping: v.optional(v.boolean()),
        }),
      },
      'application/xml': {
        schema: v.object({
          address: QuoteDataAddressInterfaceSchema,
          useForShipping: v.optional(v.boolean()),
        }),
      },
    },
  }
export const QuoteCartItemRepositoryV1SavePostQuotecartitemrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ cartItem: QuoteDataCartItemInterfaceSchema }) },
    'application/xml': { schema: v.object({ cartItem: QuoteDataCartItemInterfaceSchema }) },
  },
}
export const QuoteCartManagementV1AssignCustomerPutQuotecartmanagementv1assigncustomerputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({
          customerId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The customer ID.')),
          storeId: v.pipe(v.number(), v.integer()),
        }),
      },
      'application/xml': {
        schema: v.object({
          customerId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The customer ID.')),
          storeId: v.pipe(v.number(), v.integer()),
        }),
      },
    },
  }
export const QuoteCartManagementV1PlaceOrderPutQuotecartmanagementv1placeorderputbodyRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ paymentMethod: QuoteDataPaymentInterfaceSchema })),
    },
    'application/xml': {
      schema: v.partial(v.object({ paymentMethod: QuoteDataPaymentInterfaceSchema })),
    },
  },
}
export const QuoteCartRepositoryV1SavePutQuotecartrepositoryv1saveputbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ quote: QuoteDataCartInterfaceSchema }) },
    'application/xml': { schema: v.object({ quote: QuoteDataCartInterfaceSchema }) },
  },
}
export const QuoteCartTotalManagementV1CollectTotalsPutQuotecarttotalmanagementv1collecttotalsputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({
          additionalData: v.optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
          shippingCarrierCode: v.optional(v.pipe(v.string(), v.description('The carrier code.'))),
          shippingMethodCode: v.optional(
            v.pipe(v.string(), v.description('The shipping method code.')),
          ),
        }),
      },
      'application/xml': {
        schema: v.object({
          additionalData: v.optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
          shippingCarrierCode: v.optional(v.pipe(v.string(), v.description('The carrier code.'))),
          shippingMethodCode: v.optional(
            v.pipe(v.string(), v.description('The shipping method code.')),
          ),
        }),
      },
    },
  }
export const QuotePaymentMethodManagementV1SetPutQuotepaymentmethodmanagementv1setputbodyRequestBody =
  {
    content: {
      'application/json': { schema: v.object({ method: QuoteDataPaymentInterfaceSchema }) },
      'application/xml': { schema: v.object({ method: QuoteDataPaymentInterfaceSchema }) },
    },
  }
export const QuoteShipmentEstimationV1EstimateByExtendedAddressPostQuoteshipmentestimationv1estimatebyextendedaddresspostbodyRequestBody =
  {
    content: {
      'application/json': { schema: v.object({ address: QuoteDataAddressInterfaceSchema }) },
      'application/xml': { schema: v.object({ address: QuoteDataAddressInterfaceSchema }) },
    },
  }
export const QuoteShippingMethodManagementV1EstimateByAddressIdPostQuoteshippingmethodmanagementv1estimatebyaddressidpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({
          addressId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The estimate address id'),
          ),
        }),
      },
      'application/xml': {
        schema: v.object({
          addressId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The estimate address id'),
          ),
        }),
      },
    },
  }
export const RmaRmaManagementV1SaveRmaPostRmarmamanagementv1savermapostbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ rmaDataObject: RmaDataRmaInterfaceSchema }) },
    'application/xml': { schema: v.object({ rmaDataObject: RmaDataRmaInterfaceSchema }) },
  },
}
export const SalesOrderRepositoryV1SavePostSalesorderrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ entity: SalesDataOrderInterfaceSchema }) },
    'application/xml': { schema: v.object({ entity: SalesDataOrderInterfaceSchema }) },
  },
}
export const SalesRuleCouponRepositoryV1SavePostSalesrulecouponrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: v.object({ coupon: SalesRuleDataCouponInterfaceSchema }) },
      'application/xml': { schema: v.object({ coupon: SalesRuleDataCouponInterfaceSchema }) },
    },
  }
export const SalesRuleRuleRepositoryV1SavePostSalesrulerulerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ rule: SalesRuleDataRuleInterfaceSchema }) },
    'application/xml': { schema: v.object({ rule: SalesRuleDataRuleInterfaceSchema }) },
  },
}
export const SharedCatalogCategoryManagementV1AssignCategoriesPostSharedcatalogcategorymanagementv1assigncategoriespostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ categories: v.array(CatalogDataCategoryInterfaceSchema) }),
      },
      'application/xml': {
        schema: v.object({ categories: v.array(CatalogDataCategoryInterfaceSchema) }),
      },
    },
  }
export const SharedCatalogCompanyManagementV1AssignCompaniesPostSharedcatalogcompanymanagementv1assigncompaniespostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ companies: v.array(CompanyDataCompanyInterfaceSchema) }),
      },
      'application/xml': {
        schema: v.object({ companies: v.array(CompanyDataCompanyInterfaceSchema) }),
      },
    },
  }
export const SharedCatalogProductManagementV1AssignProductsPostSharedcatalogproductmanagementv1assignproductspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ products: v.array(CatalogDataProductInterfaceSchema) }),
      },
      'application/xml': {
        schema: v.object({ products: v.array(CatalogDataProductInterfaceSchema) }),
      },
    },
  }
export const SharedCatalogSharedCatalogRepositoryV1SavePostSharedcatalogsharedcatalogrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
      },
      'application/xml': {
        schema: v.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
      },
    },
  }
export const TaxTaxClassRepositoryV1SavePostTaxtaxclassrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ taxClass: TaxDataTaxClassInterfaceSchema }) },
    'application/xml': { schema: v.object({ taxClass: TaxDataTaxClassInterfaceSchema }) },
  },
}
export const TaxTaxRateRepositoryV1SavePostTaxtaxraterepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ taxRate: TaxDataTaxRateInterfaceSchema }) },
    'application/xml': { schema: v.object({ taxRate: TaxDataTaxRateInterfaceSchema }) },
  },
}
export const TaxTaxRuleRepositoryV1SavePostTaxtaxrulerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: v.object({ rule: TaxDataTaxRuleInterfaceSchema }) },
    'application/xml': { schema: v.object({ rule: TaxDataTaxRuleInterfaceSchema }) },
  },
}
export const TemandoShippingCollectionPointCartCollectionPointManagementV1SaveSearchRequestPutTemandoshippingcollectionpointcartcollectionpointmanagementv1savesearchrequestputbodyRequestBody =
  {
    content: {
      'application/json': { schema: v.object({ countryId: v.string(), postcode: v.string() }) },
      'application/xml': { schema: v.object({ countryId: v.string(), postcode: v.string() }) },
    },
  }
export const TemandoShippingCollectionPointCartCollectionPointManagementV1SelectCollectionPointPostTemandoshippingcollectionpointcartcollectionpointmanagementv1selectcollectionpointpostbodyRequestBody =
  {
    content: {
      'application/json': { schema: v.object({ entityId: v.pipe(v.number(), v.integer()) }) },
      'application/xml': { schema: v.object({ entityId: v.pipe(v.number(), v.integer()) }) },
    },
  }
export const TemandoShippingQuoteCartCheckoutFieldManagementV1SaveCheckoutFieldsPostTemandoshippingquotecartcheckoutfieldmanagementv1savecheckoutfieldspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: v.object({ serviceSelection: v.array(FrameworkAttributeInterfaceSchema) }),
      },
      'application/xml': {
        schema: v.object({ serviceSelection: v.array(FrameworkAttributeInterfaceSchema) }),
      },
    },
  }
export const TemandoShippingQuoteCartDeliveryOptionManagementV1SavePostTemandoshippingquotecartdeliveryoptionmanagementv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: v.object({ selectedOption: v.string() }) },
      'application/xml': { schema: v.object({ selectedOption: v.string() }) },
    },
  }

export const deleteV1AddressesAddressIdHandler = defineHandler({
  param: v.object({
    addressId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const putV1AmazonBillingAddressAmazonOrderReferenceIdHandler = defineHandler({
  param: v.object({ amazonOrderReferenceId: v.string() }),
  json: v.object({ addressConsentToken: v.string() }),
  response: v.string(),
})

export const putV1AmazonShippingAddressAmazonOrderReferenceIdHandler = defineHandler({
  param: v.object({ amazonOrderReferenceId: v.string() }),
  json: v.object({ addressConsentToken: v.string() }),
  response: v.string(),
})

export const deleteV1AmazonOrderRefHandler = defineHandler({})

export const getV1AnalyticsLinkHandler = defineHandler({
  response: AnalyticsDataLinkInterfaceSchema,
})

export const getV1AttributeMetadataCustomerHandler = defineHandler({
  response: v.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1AttributeMetadataCustomerAttributeAttributeCodeHandler = defineHandler({
  param: v.object({ attributeCode: v.string() }),
  response: CustomerDataAttributeMetadataInterfaceSchema,
})

export const getV1AttributeMetadataCustomerCustomHandler = defineHandler({
  query: v.partial(v.object({ dataInterfaceName: v.string() })),
  response: v.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1AttributeMetadataCustomerFormFormCodeHandler = defineHandler({
  param: v.object({ formCode: v.string() }),
  response: v.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1AttributeMetadataCustomerAddressHandler = defineHandler({
  response: v.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1AttributeMetadataCustomerAddressAttributeAttributeCodeHandler = defineHandler({
  param: v.object({ attributeCode: v.string() }),
  response: CustomerDataAttributeMetadataInterfaceSchema,
})

export const getV1AttributeMetadataCustomerAddressCustomHandler = defineHandler({
  query: v.partial(v.object({ dataInterfaceName: v.string() })),
  response: v.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1AttributeMetadataCustomerAddressFormFormCodeHandler = defineHandler({
  param: v.object({ formCode: v.string() }),
  response: v.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1BulkBulkUuidDetailedStatusHandler = defineHandler({
  param: v.object({ bulkUuid: v.string() }),
  response: AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema,
})

export const getV1BulkBulkUuidOperationStatusStatusHandler = defineHandler({
  param: v.object({
    bulkUuid: v.string(),
    status: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const getV1BulkBulkUuidStatusHandler = defineHandler({
  param: v.object({ bulkUuid: v.string() }),
  response: AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema,
})

export const postV1BundleProductsOptionsAddHandler = defineHandler({
  json: v.object({ option: BundleDataOptionInterfaceSchema }),
  response: v.pipe(v.number(), v.integer()),
})

export const getV1BundleProductsOptionsTypesHandler = defineHandler({
  response: v.array(BundleDataOptionTypeInterfaceSchema),
})

export const putV1BundleProductsOptionsOptionIdHandler = defineHandler({
  param: v.object({ optionId: v.string() }),
  json: v.object({ option: BundleDataOptionInterfaceSchema }),
  response: v.pipe(v.number(), v.integer()),
})

export const getV1BundleProductsProductSkuChildrenHandler = defineHandler({
  param: v.object({ productSku: v.string() }),
  query: v.partial(
    v.object({
      optionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(BundleDataLinkInterfaceSchema),
})

export const putV1BundleProductsSkuLinksIdHandler = defineHandler({
  param: v.object({ sku: v.string(), id: v.string() }),
  json: v.object({ linkedProduct: BundleDataLinkInterfaceSchema }),
  response: v.boolean(),
})

export const postV1BundleProductsSkuLinksOptionIdHandler = defineHandler({
  param: v.object({
    sku: v.string(),
    optionId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ linkedProduct: BundleDataLinkInterfaceSchema }),
  response: v.pipe(v.number(), v.integer()),
})

export const getV1BundleProductsSkuOptionsAllHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  response: v.array(BundleDataOptionInterfaceSchema),
})

export const getV1BundleProductsSkuOptionsOptionIdHandler = defineHandler({
  param: v.object({
    sku: v.string(),
    optionId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: BundleDataOptionInterfaceSchema,
})

export const deleteV1BundleProductsSkuOptionsOptionIdHandler = defineHandler({
  param: v.object({
    sku: v.string(),
    optionId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const deleteV1BundleProductsSkuOptionsOptionIdChildrenChildSkuHandler = defineHandler({
  param: v.object({
    sku: v.string(),
    optionId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    childSku: v.string(),
  }),
  response: v.boolean(),
})

export const postV1CartsIndexHandler = defineHandler({
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Cart ID.')),
})

export const getV1CartsGuestCartsCartIdCheckGiftCardGiftCardCodeHandler = defineHandler({
  param: v.object({ cartId: v.string(), giftCardCode: v.string() }),
  response: v.number(),
})

export const postV1CartsGuestCartsCartIdGiftCardsHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
  response: v.boolean(),
})

export const deleteV1CartsGuestCartsCartIdGiftCardsGiftCardCodeHandler = defineHandler({
  param: v.object({ cartId: v.string(), giftCardCode: v.string() }),
  response: v.boolean(),
})

export const getV1CartsLicenceHandler = defineHandler({
  response: v.array(CheckoutAgreementsDataAgreementInterfaceSchema),
})

export const getV1CartsMineHandler = defineHandler({ response: QuoteDataCartInterfaceSchema })

export const putV1CartsMineHandler = defineHandler({
  json: v.object({ quote: QuoteDataCartInterfaceSchema }),
})

export const postV1CartsMineHandler = defineHandler({
  response: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
    ),
  ),
})

export const postV1CartsMineBalanceApplyHandler = defineHandler({ response: v.boolean() })

export const postV1CartsMineBalanceUnapplyHandler = defineHandler({ response: v.boolean() })

export const getV1CartsMineBillingAddressHandler = defineHandler({
  response: QuoteDataAddressInterfaceSchema,
})

export const postV1CartsMineBillingAddressHandler = defineHandler({
  json: v.object({
    address: QuoteDataAddressInterfaceSchema,
    useForShipping: v.optional(v.boolean()),
  }),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Address ID.')),
})

export const getV1CartsMineCheckGiftCardGiftCardCodeHandler = defineHandler({
  param: v.object({ giftCardCode: v.string() }),
  response: v.number(),
})

export const postV1CartsMineCheckoutFieldsHandler = defineHandler({
  json: v.object({ serviceSelection: v.array(FrameworkAttributeInterfaceSchema) }),
})

export const putV1CartsMineCollectTotalsHandler = defineHandler({
  json: v.object({
    additionalData: v.optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
    shippingCarrierCode: v.optional(v.pipe(v.string(), v.description('The carrier code.'))),
    shippingMethodCode: v.optional(v.pipe(v.string(), v.description('The shipping method code.'))),
  }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const putV1CartsMineCollectionPointSearchRequestHandler = defineHandler({
  json: v.object({ countryId: v.string(), postcode: v.string() }),
  response: TemandoShippingDataCollectionPointSearchRequestInterfaceSchema,
})

export const deleteV1CartsMineCollectionPointSearchRequestHandler = defineHandler({
  response: v.boolean(),
})

export const getV1CartsMineCollectionPointSearchResultHandler = defineHandler({
  response: v.array(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema),
})

export const postV1CartsMineCollectionPointSelectHandler = defineHandler({
  json: v.object({ entityId: v.pipe(v.number(), v.integer()) }),
  response: v.boolean(),
})

export const getV1CartsMineCouponsHandler = defineHandler({
  response: v.pipe(v.string(), v.description('The coupon code data.')),
})

export const deleteV1CartsMineCouponsHandler = defineHandler({ response: v.boolean() })

export const putV1CartsMineCouponsCouponCodeHandler = defineHandler({
  param: v.object({ couponCode: v.string() }),
  response: v.boolean(),
})

export const postV1CartsMineDeliveryOptionHandler = defineHandler({
  json: v.object({ selectedOption: v.string() }),
})

export const postV1CartsMineEstimateShippingMethodsHandler = defineHandler({
  json: v.object({ address: QuoteDataAddressInterfaceSchema }),
  response: v.pipe(
    v.array(QuoteDataShippingMethodInterfaceSchema),
    v.description('An array of shipping methods'),
  ),
})

export const postV1CartsMineEstimateShippingMethodsByAddressIdHandler = defineHandler({
  json: v.object({
    addressId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The estimate address id')),
  }),
  response: v.pipe(
    v.array(QuoteDataShippingMethodInterfaceSchema),
    v.description('An array of shipping methods.'),
  ),
})

export const getV1CartsMineGiftMessageHandler = defineHandler({
  response: GiftMessageDataMessageInterfaceSchema,
})

export const postV1CartsMineGiftMessageHandler = defineHandler({
  json: v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
  response: v.boolean(),
})

export const getV1CartsMineGiftMessageItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: GiftMessageDataMessageInterfaceSchema,
})

export const postV1CartsMineGiftMessageItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
  response: v.boolean(),
})

export const postV1CartsMineGiftCardsHandler = defineHandler({
  json: v.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
  response: v.boolean(),
})

export const deleteV1CartsMineGiftCardsGiftCardCodeHandler = defineHandler({
  param: v.object({ giftCardCode: v.string() }),
  response: v.boolean(),
})

export const getV1CartsMineItemsHandler = defineHandler({
  response: v.pipe(v.array(QuoteDataCartItemInterfaceSchema), v.description('Array of items.')),
})

export const postV1CartsMineItemsHandler = defineHandler({
  json: v.object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  response: QuoteDataCartItemInterfaceSchema,
})

export const putV1CartsMineItemsItemIdHandler = defineHandler({
  param: v.object({ itemId: v.string() }),
  json: v.object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  response: QuoteDataCartItemInterfaceSchema,
})

export const deleteV1CartsMineItemsItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const putV1CartsMineOrderHandler = defineHandler({
  json: v.partial(v.object({ paymentMethod: QuoteDataPaymentInterfaceSchema })),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')),
})

export const getV1CartsMinePaymentInformationHandler = defineHandler({
  response: CheckoutDataPaymentDetailsInterfaceSchema,
})

export const postV1CartsMinePaymentInformationHandler = defineHandler({
  json: v.object({
    billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')),
})

export const getV1CartsMinePaymentMethodsHandler = defineHandler({
  response: v.pipe(
    v.array(QuoteDataPaymentMethodInterfaceSchema),
    v.description('Array of payment methods.'),
  ),
})

export const getV1CartsMineSelectedPaymentMethodHandler = defineHandler({
  response: QuoteDataPaymentInterfaceSchema,
})

export const putV1CartsMineSelectedPaymentMethodHandler = defineHandler({
  json: v.object({ method: QuoteDataPaymentInterfaceSchema }),
  response: v.pipe(v.string(), v.description('redirect url or error message.')),
})

export const postV1CartsMineSetPaymentInformationHandler = defineHandler({
  json: v.object({
    billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')),
})

export const postV1CartsMineShippingInformationHandler = defineHandler({
  json: v.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
  response: CheckoutDataPaymentDetailsInterfaceSchema,
})

export const getV1CartsMineShippingMethodsHandler = defineHandler({
  response: v.pipe(
    v.array(QuoteDataShippingMethodInterfaceSchema),
    v.description('An array of shipping methods.'),
  ),
})

export const getV1CartsMineTotalsHandler = defineHandler({
  response: QuoteDataTotalsInterfaceSchema,
})

export const postV1CartsMineTotalsInformationHandler = defineHandler({
  json: v.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const getV1CartsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: QuoteDataCartSearchResultsInterfaceSchema,
})

export const getV1CartsCartIdHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: QuoteDataCartInterfaceSchema,
})

export const putV1CartsCartIdHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    customerId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The customer ID.')),
    storeId: v.pipe(v.number(), v.integer()),
  }),
  response: v.boolean(),
})

export const getV1CartsCartIdBillingAddressHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: QuoteDataAddressInterfaceSchema,
})

export const postV1CartsCartIdBillingAddressHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    address: QuoteDataAddressInterfaceSchema,
    useForShipping: v.optional(v.boolean()),
  }),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Address ID.')),
})

export const getV1CartsCartIdCouponsHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.string(), v.description('The coupon code data.')),
})

export const deleteV1CartsCartIdCouponsHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const putV1CartsCartIdCouponsCouponCodeHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    couponCode: v.string(),
  }),
  response: v.boolean(),
})

export const postV1CartsCartIdEstimateShippingMethodsHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({ address: QuoteDataAddressInterfaceSchema }),
  response: v.pipe(
    v.array(QuoteDataShippingMethodInterfaceSchema),
    v.description('An array of shipping methods'),
  ),
})

export const postV1CartsCartIdEstimateShippingMethodsByAddressIdHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    addressId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The estimate address id')),
  }),
  response: v.pipe(
    v.array(QuoteDataShippingMethodInterfaceSchema),
    v.description('An array of shipping methods.'),
  ),
})

export const getV1CartsCartIdGiftMessageHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: GiftMessageDataMessageInterfaceSchema,
})

export const postV1CartsCartIdGiftMessageHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
  response: v.boolean(),
})

export const getV1CartsCartIdGiftMessageItemIdHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: GiftMessageDataMessageInterfaceSchema,
})

export const postV1CartsCartIdGiftMessageItemIdHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
  response: v.boolean(),
})

export const putV1CartsCartIdGiftCardsHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
  response: v.boolean(),
})

export const deleteV1CartsCartIdGiftCardsGiftCardCodeHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    giftCardCode: v.string(),
  }),
  response: v.boolean(),
})

export const getV1CartsCartIdItemsHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.array(QuoteDataCartItemInterfaceSchema), v.description('Array of items.')),
})

export const putV1CartsCartIdItemsItemIdHandler = defineHandler({
  param: v.object({ cartId: v.string(), itemId: v.string() }),
  json: v.object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  response: QuoteDataCartItemInterfaceSchema,
})

export const deleteV1CartsCartIdItemsItemIdHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const putV1CartsCartIdOrderHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(v.object({ paymentMethod: QuoteDataPaymentInterfaceSchema })),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')),
})

export const getV1CartsCartIdPaymentMethodsHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(
    v.array(QuoteDataPaymentMethodInterfaceSchema),
    v.description('Array of payment methods.'),
  ),
})

export const getV1CartsCartIdSelectedPaymentMethodHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: QuoteDataPaymentInterfaceSchema,
})

export const putV1CartsCartIdSelectedPaymentMethodHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ method: QuoteDataPaymentInterfaceSchema }),
  response: v.pipe(v.string(), v.description('redirect url or error message.')),
})

export const postV1CartsCartIdShippingInformationHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
  response: CheckoutDataPaymentDetailsInterfaceSchema,
})

export const getV1CartsCartIdShippingMethodsHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(
    v.array(QuoteDataShippingMethodInterfaceSchema),
    v.description('An array of shipping methods.'),
  ),
})

export const getV1CartsCartIdTotalsHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const postV1CartsCartIdTotalsInformationHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const getV1CartsQuoteIdGiftCardsHandler = defineHandler({
  param: v.object({
    quoteId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: GiftCardAccountDataGiftCardAccountInterfaceSchema,
})

export const postV1CartsQuoteIdItemsHandler = defineHandler({
  param: v.object({ quoteId: v.string() }),
  json: v.object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  response: QuoteDataCartItemInterfaceSchema,
})

export const getV1CategoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      rootCategoryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      depth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CatalogDataCategoryTreeInterfaceSchema,
})

export const postV1CategoriesHandler = defineHandler({
  json: v.object({ category: CatalogDataCategoryInterfaceSchema }),
  response: CatalogDataCategoryInterfaceSchema,
})

export const getV1CategoriesAttributesHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CatalogDataCategoryAttributeSearchResultsInterfaceSchema,
})

export const getV1CategoriesAttributesAttributeCodeHandler = defineHandler({
  param: v.object({ attributeCode: v.string() }),
  response: CatalogDataCategoryAttributeInterfaceSchema,
})

export const getV1CategoriesAttributesAttributeCodeOptionsHandler = defineHandler({
  param: v.object({ attributeCode: v.string() }),
  response: v.array(EavDataAttributeOptionInterfaceSchema),
})

export const getV1CategoriesListHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CatalogDataCategorySearchResultsInterfaceSchema,
})

export const getV1CategoriesCategoryIdHandler = defineHandler({
  param: v.object({
    categoryId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CatalogDataCategoryInterfaceSchema,
})

export const deleteV1CategoriesCategoryIdHandler = defineHandler({
  param: v.object({
    categoryId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.boolean(), v.description('Will returned True if deleted')),
})

export const putV1CategoriesCategoryIdMoveHandler = defineHandler({
  param: v.object({
    categoryId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    afterId: v.optional(v.pipe(v.number(), v.integer())),
    parentId: v.pipe(v.number(), v.integer()),
  }),
  response: v.boolean(),
})

export const getV1CategoriesCategoryIdProductsHandler = defineHandler({
  param: v.object({
    categoryId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(CatalogDataCategoryProductLinkInterfaceSchema),
})

export const putV1CategoriesCategoryIdProductsHandler = defineHandler({
  param: v.object({ categoryId: v.string() }),
  json: v.object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
  response: v.pipe(v.boolean(), v.description('will returned True if assigned')),
})

export const postV1CategoriesCategoryIdProductsHandler = defineHandler({
  param: v.object({ categoryId: v.string() }),
  json: v.object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
  response: v.pipe(v.boolean(), v.description('will returned True if assigned')),
})

export const deleteV1CategoriesCategoryIdProductsSkuHandler = defineHandler({
  param: v.object({ categoryId: v.string(), sku: v.string() }),
  response: v.pipe(
    v.boolean(),
    v.description('will returned True if products successfully deleted'),
  ),
})

export const putV1CategoriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ category: CatalogDataCategoryInterfaceSchema }),
  response: CatalogDataCategoryInterfaceSchema,
})

export const postV1CmsBlockHandler = defineHandler({
  json: v.object({ block: CmsDataBlockInterfaceSchema }),
  response: CmsDataBlockInterfaceSchema,
})

export const getV1CmsBlockSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CmsDataBlockSearchResultsInterfaceSchema,
})

export const getV1CmsBlockBlockIdHandler = defineHandler({
  param: v.object({
    blockId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CmsDataBlockInterfaceSchema,
})

export const deleteV1CmsBlockBlockIdHandler = defineHandler({
  param: v.object({
    blockId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const putV1CmsBlockIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ block: CmsDataBlockInterfaceSchema }),
  response: CmsDataBlockInterfaceSchema,
})

export const postV1CmsPageHandler = defineHandler({
  json: v.object({ page: CmsDataPageInterfaceSchema }),
  response: CmsDataPageInterfaceSchema,
})

export const getV1CmsPageSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CmsDataPageSearchResultsInterfaceSchema,
})

export const putV1CmsPageIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ page: CmsDataPageInterfaceSchema }),
  response: CmsDataPageInterfaceSchema,
})

export const getV1CmsPagePageIdHandler = defineHandler({
  param: v.object({
    pageId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CmsDataPageInterfaceSchema,
})

export const deleteV1CmsPagePageIdHandler = defineHandler({
  param: v.object({
    pageId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const getV1CompanyIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CompanyDataCompanySearchResultsInterfaceSchema,
})

export const postV1CompanyIndexHandler = defineHandler({
  json: v.object({ company: CompanyDataCompanyInterfaceSchema }),
  response: CompanyDataCompanyInterfaceSchema,
})

export const putV1CompanyAssignRolesHandler = defineHandler({
  json: v.object({
    roles: v.array(CompanyDataRoleInterfaceSchema),
    userId: v.pipe(v.number(), v.integer()),
  }),
  response: v.boolean(),
})

export const getV1CompanyRoleIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CompanyDataRoleSearchResultsInterfaceSchema,
})

export const postV1CompanyRoleIndexHandler = defineHandler({
  json: v.object({ role: CompanyDataRoleInterfaceSchema }),
  response: CompanyDataRoleInterfaceSchema,
})

export const putV1CompanyRoleIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ role: CompanyDataRoleInterfaceSchema }),
  response: CompanyDataRoleInterfaceSchema,
})

export const getV1CompanyRoleRoleIdHandler = defineHandler({
  param: v.object({
    roleId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CompanyDataRoleInterfaceSchema,
})

export const deleteV1CompanyRoleRoleIdHandler = defineHandler({
  param: v.object({
    roleId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1CompanyRoleRoleIdUsersHandler = defineHandler({
  param: v.object({
    roleId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(CustomerDataCustomerInterfaceSchema),
})

export const getV1CompanyCompanyIdHandler = defineHandler({
  param: v.object({
    companyId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CompanyDataCompanyInterfaceSchema,
})

export const putV1CompanyCompanyIdHandler = defineHandler({
  param: v.object({ companyId: v.string() }),
  json: v.object({ company: CompanyDataCompanyInterfaceSchema }),
  response: CompanyDataCompanyInterfaceSchema,
})

export const deleteV1CompanyCompanyIdHandler = defineHandler({
  param: v.object({
    companyId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1CompanyCreditsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CompanyCreditDataCreditLimitSearchResultsInterfaceSchema,
})

export const getV1CompanyCreditsCompanyCompanyIdHandler = defineHandler({
  param: v.object({
    companyId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CompanyCreditDataCreditLimitInterfaceSchema,
})

export const getV1CompanyCreditsHistoryHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CompanyCreditDataHistorySearchResultsInterfaceSchema,
})

export const putV1CompanyCreditsHistoryHistoryIdHandler = defineHandler({
  param: v.object({
    historyId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      comment: v.pipe(v.string(), v.description('[optional]')),
      purchaseOrder: v.pipe(v.string(), v.description('[optional]')),
    }),
  ),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const getV1CompanyCreditsCreditIdHandler = defineHandler({
  param: v.object({
    creditId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      reload: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: CompanyCreditDataCreditLimitInterfaceSchema,
})

export const postV1CompanyCreditsCreditIdDecreaseBalanceHandler = defineHandler({
  param: v.object({
    creditId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    comment: v.optional(v.pipe(v.string(), v.description('[optional]'))),
    currency: v.string(),
    operationType: v.pipe(v.number(), v.integer()),
    options: v.optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
    value: v.number(),
  }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const postV1CompanyCreditsCreditIdIncreaseBalanceHandler = defineHandler({
  param: v.object({
    creditId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    comment: v.optional(v.pipe(v.string(), v.description('[optional]'))),
    currency: v.string(),
    operationType: v.pipe(v.number(), v.integer()),
    options: v.optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
    value: v.number(),
  }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const putV1CompanyCreditsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ creditLimit: CompanyCreditDataCreditLimitInterfaceSchema }),
  response: CompanyCreditDataCreditLimitInterfaceSchema,
})

export const putV1ConfigurableProductsVariationHandler = defineHandler({
  json: v.object({
    options: v.array(ConfigurableProductDataOptionInterfaceSchema),
    product: CatalogDataProductInterfaceSchema,
  }),
  response: v.array(CatalogDataProductInterfaceSchema),
})

export const postV1ConfigurableProductsSkuChildHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  json: v.object({ childSku: v.string() }),
  response: v.boolean(),
})

export const getV1ConfigurableProductsSkuChildrenHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  response: v.array(CatalogDataProductInterfaceSchema),
})

export const deleteV1ConfigurableProductsSkuChildrenChildSkuHandler = defineHandler({
  param: v.object({ sku: v.string(), childSku: v.string() }),
  response: v.boolean(),
})

export const postV1ConfigurableProductsSkuOptionsHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  json: v.object({ option: ConfigurableProductDataOptionInterfaceSchema }),
  response: v.pipe(v.number(), v.integer()),
})

export const getV1ConfigurableProductsSkuOptionsAllHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  response: v.array(ConfigurableProductDataOptionInterfaceSchema),
})

export const getV1ConfigurableProductsSkuOptionsIdHandler = defineHandler({
  param: v.object({
    sku: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ConfigurableProductDataOptionInterfaceSchema,
})

export const putV1ConfigurableProductsSkuOptionsIdHandler = defineHandler({
  param: v.object({ sku: v.string(), id: v.string() }),
  json: v.object({ option: ConfigurableProductDataOptionInterfaceSchema }),
  response: v.pipe(v.number(), v.integer()),
})

export const deleteV1ConfigurableProductsSkuOptionsIdHandler = defineHandler({
  param: v.object({
    sku: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const postV1CouponsHandler = defineHandler({
  json: v.object({ coupon: SalesRuleDataCouponInterfaceSchema }),
  response: SalesRuleDataCouponInterfaceSchema,
})

export const postV1CouponsDeleteByCodesHandler = defineHandler({
  json: v.object({ codes: v.array(v.string()), ignoreInvalidCoupons: v.optional(v.boolean()) }),
  response: SalesRuleDataCouponMassDeleteResultInterfaceSchema,
})

export const postV1CouponsDeleteByIdsHandler = defineHandler({
  json: v.object({
    ids: v.array(v.pipe(v.number(), v.integer())),
    ignoreInvalidCoupons: v.optional(v.boolean()),
  }),
  response: SalesRuleDataCouponMassDeleteResultInterfaceSchema,
})

export const postV1CouponsGenerateHandler = defineHandler({
  json: v.object({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema }),
  response: v.array(v.string()),
})

export const getV1CouponsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SalesRuleDataCouponSearchResultInterfaceSchema,
})

export const getV1CouponsCouponIdHandler = defineHandler({
  param: v.object({
    couponId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SalesRuleDataCouponInterfaceSchema,
})

export const putV1CouponsCouponIdHandler = defineHandler({
  param: v.object({ couponId: v.string() }),
  json: v.object({ coupon: SalesRuleDataCouponInterfaceSchema }),
  response: SalesRuleDataCouponInterfaceSchema,
})

export const deleteV1CouponsCouponIdHandler = defineHandler({
  param: v.object({
    couponId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const postV1CreditmemoHandler = defineHandler({
  json: v.object({ entity: SalesDataCreditmemoInterfaceSchema }),
  response: SalesDataCreditmemoInterfaceSchema,
})

export const postV1CreditmemoRefundHandler = defineHandler({
  json: v.object({
    creditmemo: SalesDataCreditmemoInterfaceSchema,
    offlineRequested: v.optional(v.boolean()),
  }),
  response: SalesDataCreditmemoInterfaceSchema,
})

export const getV1CreditmemoIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SalesDataCreditmemoInterfaceSchema,
})

export const putV1CreditmemoIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1CreditmemoIdCommentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SalesDataCreditmemoCommentSearchResultInterfaceSchema,
})

export const postV1CreditmemoIdCommentsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ entity: SalesDataCreditmemoCommentInterfaceSchema }),
  response: SalesDataCreditmemoCommentInterfaceSchema,
})

export const postV1CreditmemoIdEmailsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1CreditmemosHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SalesDataCreditmemoSearchResultInterfaceSchema,
})

export const postV1CustomerGroupsHandler = defineHandler({
  json: v.object({ group: CustomerDataGroupInterfaceSchema }),
  response: CustomerDataGroupInterfaceSchema,
})

export const getV1CustomerGroupsDefaultHandler = defineHandler({
  query: v.partial(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CustomerDataGroupInterfaceSchema,
})

export const putV1CustomerGroupsDefaultIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const getV1CustomerGroupsDefaultStoreIdHandler = defineHandler({
  param: v.object({
    storeId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CustomerDataGroupInterfaceSchema,
})

export const getV1CustomerGroupsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CustomerDataGroupSearchResultsInterfaceSchema,
})

export const getV1CustomerGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CustomerDataGroupInterfaceSchema,
})

export const putV1CustomerGroupsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ group: CustomerDataGroupInterfaceSchema }),
  response: CustomerDataGroupInterfaceSchema,
})

export const deleteV1CustomerGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const getV1CustomerGroupsIdPermissionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const postV1CustomersHandler = defineHandler({
  json: v.object({
    customer: CustomerDataCustomerInterfaceSchema,
    password: v.optional(v.string()),
    redirectUrl: v.optional(v.string()),
  }),
  response: CustomerDataCustomerInterfaceSchema,
})

export const getV1CustomersAddressesAddressIdHandler = defineHandler({
  param: v.object({
    addressId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CustomerDataAddressInterfaceSchema,
})

export const postV1CustomersConfirmHandler = defineHandler({
  json: v.object({
    email: v.string(),
    redirectUrl: v.optional(v.string()),
    websiteId: v.pipe(v.number(), v.integer()),
  }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const postV1CustomersIsEmailAvailableHandler = defineHandler({
  json: v.object({
    customerEmail: v.string(),
    websiteId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('If not set, will use the current websiteId'),
      ),
    ),
  }),
  response: v.boolean(),
})

export const getV1CustomersMeHandler = defineHandler({
  response: CustomerDataCustomerInterfaceSchema,
})

export const putV1CustomersMeHandler = defineHandler({
  json: v.object({
    customer: CustomerDataCustomerInterfaceSchema,
    passwordHash: v.optional(v.string()),
  }),
  response: CustomerDataCustomerInterfaceSchema,
})

export const putV1CustomersMeActivateHandler = defineHandler({
  json: v.object({ confirmationKey: v.string() }),
  response: CustomerDataCustomerInterfaceSchema,
})

export const getV1CustomersMeBillingAddressHandler = defineHandler({
  response: CustomerDataAddressInterfaceSchema,
})

export const putV1CustomersMePasswordHandler = defineHandler({
  json: v.object({ currentPassword: v.string(), newPassword: v.string() }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const getV1CustomersMeShippingAddressHandler = defineHandler({
  response: CustomerDataAddressInterfaceSchema,
})

export const putV1CustomersPasswordHandler = defineHandler({
  json: v.object({
    email: v.string(),
    template: v.string(),
    websiteId: v.optional(v.pipe(v.number(), v.integer())),
  }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const postV1CustomersResetPasswordHandler = defineHandler({
  json: v.object({
    email: v.pipe(
      v.string(),
      v.description('If empty value given then the customer will be matched by the RP token.'),
    ),
    newPassword: v.string(),
    resetToken: v.string(),
  }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const getV1CustomersSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CustomerDataCustomerSearchResultsInterfaceSchema,
})

export const putV1CustomersValidateHandler = defineHandler({
  json: v.object({ customer: CustomerDataCustomerInterfaceSchema }),
  response: CustomerDataValidationResultsInterfaceSchema,
})

export const getV1CustomersCustomerIdHandler = defineHandler({
  param: v.object({
    customerId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CustomerDataCustomerInterfaceSchema,
})

export const putV1CustomersCustomerIdHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
  json: v.object({
    customer: CustomerDataCustomerInterfaceSchema,
    passwordHash: v.optional(v.string()),
  }),
  response: CustomerDataCustomerInterfaceSchema,
})

export const deleteV1CustomersCustomerIdHandler = defineHandler({
  param: v.object({
    customerId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const getV1CustomersCustomerIdBillingAddressHandler = defineHandler({
  param: v.object({
    customerId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CustomerDataAddressInterfaceSchema,
})

export const postV1CustomersCustomerIdCartsHandler = defineHandler({
  param: v.object({
    customerId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
    ),
  ),
})

export const getV1CustomersCustomerIdConfirmHandler = defineHandler({
  param: v.object({
    customerId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.string(),
})

export const getV1CustomersCustomerIdPasswordResetLinkTokenResetPasswordLinkTokenHandler =
  defineHandler({
    param: v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      resetPasswordLinkToken: v.string(),
    }),
    response: v.pipe(v.boolean(), v.description('True if the token is valid')),
  })

export const getV1CustomersCustomerIdPermissionsReadonlyHandler = defineHandler({
  param: v.object({
    customerId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1CustomersCustomerIdShippingAddressHandler = defineHandler({
  param: v.object({
    customerId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CustomerDataAddressInterfaceSchema,
})

export const putV1CustomersEmailActivateHandler = defineHandler({
  param: v.object({ email: v.string() }),
  json: v.object({ confirmationKey: v.string() }),
  response: CustomerDataCustomerInterfaceSchema,
})

export const getV1DirectoryCountriesHandler = defineHandler({
  response: v.array(DirectoryDataCountryInformationInterfaceSchema),
})

export const getV1DirectoryCountriesCountryIdHandler = defineHandler({
  param: v.object({ countryId: v.string() }),
  response: DirectoryDataCountryInformationInterfaceSchema,
})

export const getV1DirectoryCurrencyHandler = defineHandler({
  response: DirectoryDataCurrencyInformationInterfaceSchema,
})

export const postV1EavAttributeSetsHandler = defineHandler({
  json: v.object({
    attributeSet: EavDataAttributeSetInterfaceSchema,
    entityTypeCode: v.string(),
    skeletonId: v.pipe(v.number(), v.integer()),
  }),
  response: EavDataAttributeSetInterfaceSchema,
})

export const getV1EavAttributeSetsListHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: EavDataAttributeSetSearchResultsInterfaceSchema,
})

export const getV1EavAttributeSetsAttributeSetIdHandler = defineHandler({
  param: v.object({
    attributeSetId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: EavDataAttributeSetInterfaceSchema,
})

export const putV1EavAttributeSetsAttributeSetIdHandler = defineHandler({
  param: v.object({ attributeSetId: v.string() }),
  json: v.object({ attributeSet: EavDataAttributeSetInterfaceSchema }),
  response: EavDataAttributeSetInterfaceSchema,
})

export const deleteV1EavAttributeSetsAttributeSetIdHandler = defineHandler({
  param: v.object({
    attributeSetId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1GiftWrappingsHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: GiftWrappingDataWrappingSearchResultsInterfaceSchema,
})

export const postV1GiftWrappingsHandler = defineHandler({
  json: v.object({
    data: GiftWrappingDataWrappingInterfaceSchema,
    storeId: v.optional(v.pipe(v.number(), v.integer())),
  }),
  response: GiftWrappingDataWrappingInterfaceSchema,
})

export const getV1GiftWrappingsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: GiftWrappingDataWrappingInterfaceSchema,
})

export const deleteV1GiftWrappingsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const putV1GiftWrappingsWrappingIdHandler = defineHandler({
  param: v.object({ wrappingId: v.string() }),
  json: v.object({
    data: GiftWrappingDataWrappingInterfaceSchema,
    storeId: v.optional(v.pipe(v.number(), v.integer())),
  }),
  response: GiftWrappingDataWrappingInterfaceSchema,
})

export const postV1GiftregistryMineEstimateShippingMethodsHandler = defineHandler({
  json: v.object({
    registryId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The estimate registry id')),
  }),
  response: v.pipe(
    v.array(QuoteDataShippingMethodInterfaceSchema),
    v.description('An array of shipping methods.'),
  ),
})

export const postV1GuestCartsHandler = defineHandler({
  response: v.pipe(v.string(), v.description('Cart ID.')),
})

export const getV1GuestCartsCartIdHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  response: QuoteDataCartInterfaceSchema,
})

export const putV1GuestCartsCartIdHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({
    customerId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The customer ID.')),
    storeId: v.pipe(v.number(), v.integer()),
  }),
  response: v.boolean(),
})

export const getV1GuestCartsCartIdBillingAddressHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  response: QuoteDataAddressInterfaceSchema,
})

export const postV1GuestCartsCartIdBillingAddressHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({
    address: QuoteDataAddressInterfaceSchema,
    useForShipping: v.optional(v.boolean()),
  }),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Address ID.')),
})

export const postV1GuestCartsCartIdCheckoutFieldsHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({ serviceSelection: v.array(FrameworkAttributeInterfaceSchema) }),
})

export const putV1GuestCartsCartIdCollectTotalsHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({
    additionalData: v.optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
    shippingCarrierCode: v.optional(v.pipe(v.string(), v.description('The carrier code.'))),
    shippingMethodCode: v.optional(v.pipe(v.string(), v.description('The shipping method code.'))),
  }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const putV1GuestCartsCartIdCollectionPointSearchRequestHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({ countryId: v.string(), postcode: v.string() }),
  response: TemandoShippingDataCollectionPointSearchRequestInterfaceSchema,
})

export const deleteV1GuestCartsCartIdCollectionPointSearchRequestHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  response: v.boolean(),
})

export const getV1GuestCartsCartIdCollectionPointSearchResultHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  response: v.array(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema),
})

export const postV1GuestCartsCartIdCollectionPointSelectHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({ entityId: v.pipe(v.number(), v.integer()) }),
  response: v.boolean(),
})

export const getV1GuestCartsCartIdCouponsHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  response: v.pipe(v.string(), v.description('The coupon code data.')),
})

export const deleteV1GuestCartsCartIdCouponsHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  response: v.boolean(),
})

export const putV1GuestCartsCartIdCouponsCouponCodeHandler = defineHandler({
  param: v.object({ cartId: v.string(), couponCode: v.string() }),
  response: v.boolean(),
})

export const postV1GuestCartsCartIdDeliveryOptionHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({ selectedOption: v.string() }),
})

export const postV1GuestCartsCartIdEstimateShippingMethodsHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({ address: QuoteDataAddressInterfaceSchema }),
  response: v.pipe(
    v.array(QuoteDataShippingMethodInterfaceSchema),
    v.description('An array of shipping methods'),
  ),
})

export const getV1GuestCartsCartIdGiftMessageHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  response: GiftMessageDataMessageInterfaceSchema,
})

export const postV1GuestCartsCartIdGiftMessageHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
  response: v.boolean(),
})

export const getV1GuestCartsCartIdGiftMessageItemIdHandler = defineHandler({
  param: v.object({
    cartId: v.string(),
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: GiftMessageDataMessageInterfaceSchema,
})

export const postV1GuestCartsCartIdGiftMessageItemIdHandler = defineHandler({
  param: v.object({
    cartId: v.string(),
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
  response: v.boolean(),
})

export const getV1GuestCartsCartIdItemsHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  response: v.pipe(v.array(QuoteDataCartItemInterfaceSchema), v.description('Array of items.')),
})

export const postV1GuestCartsCartIdItemsHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  response: QuoteDataCartItemInterfaceSchema,
})

export const putV1GuestCartsCartIdItemsItemIdHandler = defineHandler({
  param: v.object({ cartId: v.string(), itemId: v.string() }),
  json: v.object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  response: QuoteDataCartItemInterfaceSchema,
})

export const deleteV1GuestCartsCartIdItemsItemIdHandler = defineHandler({
  param: v.object({
    cartId: v.string(),
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const putV1GuestCartsCartIdOrderHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.partial(v.object({ paymentMethod: QuoteDataPaymentInterfaceSchema })),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')),
})

export const getV1GuestCartsCartIdPaymentInformationHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  response: CheckoutDataPaymentDetailsInterfaceSchema,
})

export const postV1GuestCartsCartIdPaymentInformationHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({
    billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
    email: v.string(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')),
})

export const getV1GuestCartsCartIdPaymentMethodsHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  response: v.pipe(
    v.array(QuoteDataPaymentMethodInterfaceSchema),
    v.description('Array of payment methods.'),
  ),
})

export const getV1GuestCartsCartIdSelectedPaymentMethodHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  response: QuoteDataPaymentInterfaceSchema,
})

export const putV1GuestCartsCartIdSelectedPaymentMethodHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({ method: QuoteDataPaymentInterfaceSchema }),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Payment method ID.')),
})

export const postV1GuestCartsCartIdSetPaymentInformationHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({
    billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
    email: v.string(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')),
})

export const postV1GuestCartsCartIdShippingInformationHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
  response: CheckoutDataPaymentDetailsInterfaceSchema,
})

export const getV1GuestCartsCartIdShippingMethodsHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  response: v.pipe(
    v.array(QuoteDataShippingMethodInterfaceSchema),
    v.description('An array of shipping methods.'),
  ),
})

export const getV1GuestCartsCartIdTotalsHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const postV1GuestCartsCartIdTotalsInformationHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const postV1GuestGiftregistryCartIdEstimateShippingMethodsHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({
    registryId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The estimate registry id')),
  }),
  response: v.pipe(
    v.array(QuoteDataShippingMethodInterfaceSchema),
    v.description('An array of shipping methods.'),
  ),
})

export const putV1HierarchyMoveIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ newParentId: v.pipe(v.number(), v.integer()) }),
})

export const getV1HierarchyIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(CompanyDataHierarchyInterfaceSchema),
})

export const postV1IntegrationAdminTokenHandler = defineHandler({
  json: v.object({ password: v.string(), username: v.string() }),
  response: v.pipe(v.string(), v.description('Token created')),
})

export const postV1IntegrationCustomerTokenHandler = defineHandler({
  json: v.object({ password: v.string(), username: v.string() }),
  response: v.pipe(v.string(), v.description('Token created')),
})

export const postV1InvoiceInvoiceIdRefundHandler = defineHandler({
  param: v.object({
    invoiceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      appendComment: v.boolean(),
      arguments: SalesDataCreditmemoCreationArgumentsInterfaceSchema,
      comment: SalesDataCreditmemoCommentCreationInterfaceSchema,
      isOnline: v.boolean(),
      items: v.array(SalesDataCreditmemoItemCreationInterfaceSchema),
      notify: v.boolean(),
    }),
  ),
  response: v.pipe(v.number(), v.integer()),
})

export const getV1InvoicesHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SalesDataInvoiceSearchResultInterfaceSchema,
})

export const postV1InvoicesIndexHandler = defineHandler({
  json: v.object({ entity: SalesDataInvoiceInterfaceSchema }),
  response: SalesDataInvoiceInterfaceSchema,
})

export const postV1InvoicesCommentsHandler = defineHandler({
  json: v.object({ entity: SalesDataInvoiceCommentInterfaceSchema }),
  response: SalesDataInvoiceCommentInterfaceSchema,
})

export const getV1InvoicesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SalesDataInvoiceInterfaceSchema,
})

export const postV1InvoicesIdCaptureHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.string(),
})

export const getV1InvoicesIdCommentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SalesDataInvoiceCommentSearchResultInterfaceSchema,
})

export const postV1InvoicesIdEmailsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const postV1InvoicesIdVoidHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1ModulesHandler = defineHandler({ response: v.array(v.string()) })

export const getV1NegotiableCartsCartIdBillingAddressHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: QuoteDataAddressInterfaceSchema,
})

export const postV1NegotiableCartsCartIdBillingAddressHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    address: QuoteDataAddressInterfaceSchema,
    useForShipping: v.optional(v.boolean()),
  }),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Address ID.')),
})

export const deleteV1NegotiableCartsCartIdCouponsHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const putV1NegotiableCartsCartIdCouponsCouponCodeHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    couponCode: v.string(),
  }),
  response: v.boolean(),
})

export const postV1NegotiableCartsCartIdEstimateShippingMethodsHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({ address: QuoteDataAddressInterfaceSchema }),
  response: v.pipe(
    v.array(QuoteDataShippingMethodInterfaceSchema),
    v.description('An array of shipping methods'),
  ),
})

export const postV1NegotiableCartsCartIdEstimateShippingMethodsByAddressIdHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    addressId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The estimate address id')),
  }),
  response: v.pipe(
    v.array(QuoteDataShippingMethodInterfaceSchema),
    v.description('An array of shipping methods.'),
  ),
})

export const postV1NegotiableCartsCartIdGiftCardsHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
  response: v.boolean(),
})

export const deleteV1NegotiableCartsCartIdGiftCardsGiftCardCodeHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    giftCardCode: v.string(),
  }),
  response: v.boolean(),
})

export const getV1NegotiableCartsCartIdPaymentInformationHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CheckoutDataPaymentDetailsInterfaceSchema,
})

export const postV1NegotiableCartsCartIdPaymentInformationHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')),
})

export const postV1NegotiableCartsCartIdSetPaymentInformationHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')),
})

export const postV1NegotiableCartsCartIdShippingInformationHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
  response: CheckoutDataPaymentDetailsInterfaceSchema,
})

export const getV1NegotiableCartsCartIdTotalsHandler = defineHandler({
  param: v.object({
    cartId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: QuoteDataTotalsInterfaceSchema,
})

export const getV1NegotiableQuoteAttachmentContentHandler = defineHandler({
  query: v.object({
    attachmentIds: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    ),
  }),
  response: v.array(NegotiableQuoteDataAttachmentContentInterfaceSchema),
})

export const postV1NegotiableQuoteDeclineHandler = defineHandler({
  json: v.object({ quoteId: v.pipe(v.number(), v.integer()), reason: v.string() }),
  response: v.boolean(),
})

export const postV1NegotiableQuotePricesUpdatedHandler = defineHandler({
  json: v.object({ quoteIds: v.array(v.pipe(v.number(), v.integer())) }),
  response: v.boolean(),
})

export const postV1NegotiableQuoteRequestHandler = defineHandler({
  json: v.object({
    comment: v.optional(v.string()),
    files: v.optional(v.array(NegotiableQuoteDataAttachmentContentInterfaceSchema)),
    quoteId: v.pipe(v.number(), v.integer()),
    quoteName: v.string(),
  }),
  response: v.boolean(),
})

export const postV1NegotiableQuoteSubmitToCustomerHandler = defineHandler({
  json: v.object({
    comment: v.optional(v.string()),
    files: v.optional(v.array(NegotiableQuoteDataAttachmentContentInterfaceSchema)),
    quoteId: v.pipe(v.number(), v.integer()),
  }),
  response: v.boolean(),
})

export const putV1NegotiableQuoteQuoteIdHandler = defineHandler({
  param: v.object({ quoteId: v.string() }),
  json: v.object({ quote: QuoteDataCartInterfaceSchema }),
})

export const getV1NegotiableQuoteQuoteIdCommentsHandler = defineHandler({
  param: v.object({
    quoteId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(
    v.array(NegotiableQuoteDataCommentInterfaceSchema),
    v.description('An array of quote comments.'),
  ),
})

export const putV1NegotiableQuoteQuoteIdShippingMethodHandler = defineHandler({
  param: v.object({
    quoteId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    shippingMethod: v.pipe(v.string(), v.description('The shipping method code.')),
  }),
  response: v.boolean(),
})

export const postV1OrderOrderIdInvoiceHandler = defineHandler({
  param: v.object({
    orderId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      appendComment: v.boolean(),
      arguments: SalesDataInvoiceCreationArgumentsInterfaceSchema,
      capture: v.boolean(),
      comment: SalesDataInvoiceCommentCreationInterfaceSchema,
      items: v.array(SalesDataInvoiceItemCreationInterfaceSchema),
      notify: v.boolean(),
    }),
  ),
  response: v.pipe(v.number(), v.integer()),
})

export const postV1OrderOrderIdRefundHandler = defineHandler({
  param: v.object({
    orderId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      appendComment: v.boolean(),
      arguments: SalesDataCreditmemoCreationArgumentsInterfaceSchema,
      comment: SalesDataCreditmemoCommentCreationInterfaceSchema,
      items: v.array(SalesDataCreditmemoItemCreationInterfaceSchema),
      notify: v.boolean(),
    }),
  ),
  response: v.pipe(v.number(), v.integer()),
})

export const postV1OrderOrderIdShipHandler = defineHandler({
  param: v.object({
    orderId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      appendComment: v.boolean(),
      arguments: SalesDataShipmentCreationArgumentsInterfaceSchema,
      comment: SalesDataShipmentCommentCreationInterfaceSchema,
      items: v.array(SalesDataShipmentItemCreationInterfaceSchema),
      notify: v.boolean(),
      packages: v.array(SalesDataShipmentPackageCreationInterfaceSchema),
      tracks: v.array(SalesDataShipmentTrackCreationInterfaceSchema),
    }),
  ),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id of created Shipment.')),
})

export const getV1OrdersHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SalesDataOrderSearchResultInterfaceSchema,
})

export const postV1OrdersIndexHandler = defineHandler({
  json: v.object({ entity: SalesDataOrderInterfaceSchema }),
  response: SalesDataOrderInterfaceSchema,
})

export const putV1OrdersCreateHandler = defineHandler({
  json: v.object({ entity: SalesDataOrderInterfaceSchema }),
  response: SalesDataOrderInterfaceSchema,
})

export const getV1OrdersItemsHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SalesDataOrderItemSearchResultInterfaceSchema,
})

export const getV1OrdersItemsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SalesDataOrderItemInterfaceSchema,
})

export const getV1OrdersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SalesDataOrderInterfaceSchema,
})

export const postV1OrdersIdCancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1OrdersIdCommentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SalesDataOrderStatusHistorySearchResultInterfaceSchema,
})

export const postV1OrdersIdCommentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ statusHistory: SalesDataOrderStatusHistoryInterfaceSchema }),
  response: v.boolean(),
})

export const postV1OrdersIdEmailsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const postV1OrdersIdHoldHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1OrdersIdStatusesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.string(), v.description('Order status.')),
})

export const postV1OrdersIdUnholdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const putV1OrdersParentIdHandler = defineHandler({
  param: v.object({ parent_id: v.string() }),
  json: v.object({ entity: SalesDataOrderAddressInterfaceSchema }),
  response: SalesDataOrderAddressInterfaceSchema,
})

export const getV1ProductsHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CatalogDataProductSearchResultsInterfaceSchema,
})

export const postV1ProductsHandler = defineHandler({
  json: v.object({
    product: CatalogDataProductInterfaceSchema,
    saveOptions: v.optional(v.boolean()),
  }),
  response: CatalogDataProductInterfaceSchema,
})

export const getV1ProductsRenderInfoHandler = defineHandler({
  query: v.object({
    'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
    'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
    'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
    'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
    'searchCriteria[pageSize]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    'searchCriteria[currentPage]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    storeId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    currencyCode: v.string(),
  }),
  response: CatalogDataProductRenderSearchResultsInterfaceSchema,
})

export const postV1ProductsAttributeSetsHandler = defineHandler({
  json: v.object({
    attributeSet: EavDataAttributeSetInterfaceSchema,
    skeletonId: v.pipe(v.number(), v.integer()),
  }),
  response: EavDataAttributeSetInterfaceSchema,
})

export const postV1ProductsAttributeSetsAttributesHandler = defineHandler({
  json: v.object({
    attributeCode: v.string(),
    attributeGroupId: v.pipe(v.number(), v.integer()),
    attributeSetId: v.pipe(v.number(), v.integer()),
    sortOrder: v.pipe(v.number(), v.integer()),
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const postV1ProductsAttributeSetsGroupsHandler = defineHandler({
  json: v.object({ group: EavDataAttributeGroupInterfaceSchema }),
  response: EavDataAttributeGroupInterfaceSchema,
})

export const getV1ProductsAttributeSetsGroupsListHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: EavDataAttributeGroupSearchResultsInterfaceSchema,
})

export const deleteV1ProductsAttributeSetsGroupsGroupIdHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1ProductsAttributeSetsSetsListHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: EavDataAttributeSetSearchResultsInterfaceSchema,
})

export const getV1ProductsAttributeSetsAttributeSetIdHandler = defineHandler({
  param: v.object({
    attributeSetId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: EavDataAttributeSetInterfaceSchema,
})

export const putV1ProductsAttributeSetsAttributeSetIdHandler = defineHandler({
  param: v.object({ attributeSetId: v.string() }),
  json: v.object({ attributeSet: EavDataAttributeSetInterfaceSchema }),
  response: EavDataAttributeSetInterfaceSchema,
})

export const deleteV1ProductsAttributeSetsAttributeSetIdHandler = defineHandler({
  param: v.object({
    attributeSetId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1ProductsAttributeSetsAttributeSetIdAttributesHandler = defineHandler({
  param: v.object({ attributeSetId: v.string() }),
  response: v.array(CatalogDataProductAttributeInterfaceSchema),
})

export const deleteV1ProductsAttributeSetsAttributeSetIdAttributesAttributeCodeHandler =
  defineHandler({
    param: v.object({ attributeSetId: v.string(), attributeCode: v.string() }),
    response: v.boolean(),
  })

export const putV1ProductsAttributeSetsAttributeSetIdGroupsHandler = defineHandler({
  param: v.object({ attributeSetId: v.string() }),
  json: v.object({ group: EavDataAttributeGroupInterfaceSchema }),
  response: EavDataAttributeGroupInterfaceSchema,
})

export const getV1ProductsAttributesHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CatalogDataProductAttributeSearchResultsInterfaceSchema,
})

export const postV1ProductsAttributesHandler = defineHandler({
  json: v.object({ attribute: CatalogDataProductAttributeInterfaceSchema }),
  response: CatalogDataProductAttributeInterfaceSchema,
})

export const getV1ProductsAttributesTypesHandler = defineHandler({
  response: v.array(CatalogDataProductAttributeTypeInterfaceSchema),
})

export const getV1ProductsAttributesAttributeCodeHandler = defineHandler({
  param: v.object({ attributeCode: v.string() }),
  response: CatalogDataProductAttributeInterfaceSchema,
})

export const putV1ProductsAttributesAttributeCodeHandler = defineHandler({
  param: v.object({ attributeCode: v.string() }),
  json: v.object({ attribute: CatalogDataProductAttributeInterfaceSchema }),
  response: CatalogDataProductAttributeInterfaceSchema,
})

export const deleteV1ProductsAttributesAttributeCodeHandler = defineHandler({
  param: v.object({ attributeCode: v.string() }),
  response: v.boolean(),
})

export const getV1ProductsAttributesAttributeCodeOptionsHandler = defineHandler({
  param: v.object({ attributeCode: v.string() }),
  response: v.array(EavDataAttributeOptionInterfaceSchema),
})

export const postV1ProductsAttributesAttributeCodeOptionsHandler = defineHandler({
  param: v.object({ attributeCode: v.string() }),
  json: v.object({ option: EavDataAttributeOptionInterfaceSchema }),
  response: v.boolean(),
})

export const deleteV1ProductsAttributesAttributeCodeOptionsOptionIdHandler = defineHandler({
  param: v.object({ attributeCode: v.string(), optionId: v.string() }),
  response: v.boolean(),
})

export const postV1ProductsBasePricesHandler = defineHandler({
  json: v.object({ prices: v.array(CatalogDataBasePriceInterfaceSchema) }),
  response: v.array(CatalogDataPriceUpdateResultInterfaceSchema),
})

export const postV1ProductsBasePricesInformationHandler = defineHandler({
  json: v.object({ skus: v.array(v.string()) }),
  response: v.array(CatalogDataBasePriceInterfaceSchema),
})

export const postV1ProductsCostHandler = defineHandler({
  json: v.object({ prices: v.array(CatalogDataCostInterfaceSchema) }),
  response: v.array(CatalogDataPriceUpdateResultInterfaceSchema),
})

export const postV1ProductsCostDeleteHandler = defineHandler({
  json: v.object({ skus: v.array(v.string()) }),
  response: v.pipe(v.boolean(), v.description('Will return True if deleted.')),
})

export const postV1ProductsCostInformationHandler = defineHandler({
  json: v.object({ skus: v.array(v.string()) }),
  response: v.array(CatalogDataCostInterfaceSchema),
})

export const deleteV1ProductsDownloadableLinksSamplesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const deleteV1ProductsDownloadableLinksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1ProductsLinksTypesHandler = defineHandler({
  response: v.array(CatalogDataProductLinkTypeInterfaceSchema),
})

export const getV1ProductsLinksTypeAttributesHandler = defineHandler({
  param: v.object({ type: v.string() }),
  response: v.array(CatalogDataProductLinkAttributeInterfaceSchema),
})

export const getV1ProductsMediaTypesAttributeSetNameHandler = defineHandler({
  param: v.object({ attributeSetName: v.string() }),
  response: v.pipe(
    v.array(CatalogDataProductAttributeInterfaceSchema),
    v.description('list of media attributes'),
  ),
})

export const postV1ProductsOptionsHandler = defineHandler({
  json: v.object({ option: CatalogDataProductCustomOptionInterfaceSchema }),
  response: CatalogDataProductCustomOptionInterfaceSchema,
})

export const getV1ProductsOptionsTypesHandler = defineHandler({
  response: v.array(CatalogDataProductCustomOptionTypeInterfaceSchema),
})

export const putV1ProductsOptionsOptionIdHandler = defineHandler({
  param: v.object({ optionId: v.string() }),
  json: v.object({ option: CatalogDataProductCustomOptionInterfaceSchema }),
  response: CatalogDataProductCustomOptionInterfaceSchema,
})

export const postV1ProductsSpecialPriceHandler = defineHandler({
  json: v.object({ prices: v.array(CatalogDataSpecialPriceInterfaceSchema) }),
  response: v.array(CatalogDataPriceUpdateResultInterfaceSchema),
})

export const postV1ProductsSpecialPriceDeleteHandler = defineHandler({
  json: v.object({ prices: v.array(CatalogDataSpecialPriceInterfaceSchema) }),
  response: v.array(CatalogDataPriceUpdateResultInterfaceSchema),
})

export const postV1ProductsSpecialPriceInformationHandler = defineHandler({
  json: v.object({ skus: v.array(v.string()) }),
  response: v.array(CatalogDataSpecialPriceInterfaceSchema),
})

export const putV1ProductsTierPricesHandler = defineHandler({
  json: v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) }),
  response: v.array(CatalogDataPriceUpdateResultInterfaceSchema),
})

export const postV1ProductsTierPricesHandler = defineHandler({
  json: v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) }),
  response: v.array(CatalogDataPriceUpdateResultInterfaceSchema),
})

export const postV1ProductsTierPricesDeleteHandler = defineHandler({
  json: v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) }),
  response: v.array(CatalogDataPriceUpdateResultInterfaceSchema),
})

export const postV1ProductsTierPricesInformationHandler = defineHandler({
  json: v.object({ skus: v.array(v.string()) }),
  response: v.array(CatalogDataTierPriceInterfaceSchema),
})

export const getV1ProductsTypesHandler = defineHandler({
  response: v.array(CatalogDataProductTypeInterfaceSchema),
})

export const putV1ProductsProductSkuStockItemsItemIdHandler = defineHandler({
  param: v.object({ productSku: v.string(), itemId: v.string() }),
  json: v.object({ stockItem: CatalogInventoryDataStockItemInterfaceSchema }),
  response: v.pipe(v.number(), v.integer()),
})

export const getV1ProductsSkuHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  query: v.partial(
    v.object({
      editMode: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      storeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      forceReload: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: CatalogDataProductInterfaceSchema,
})

export const putV1ProductsSkuHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  json: v.object({
    product: CatalogDataProductInterfaceSchema,
    saveOptions: v.optional(v.boolean()),
  }),
  response: CatalogDataProductInterfaceSchema,
})

export const deleteV1ProductsSkuHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  response: v.pipe(v.boolean(), v.description('Will returned True if deleted')),
})

export const getV1ProductsSkuDownloadableLinksHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  response: v.array(DownloadableDataLinkInterfaceSchema),
})

export const postV1ProductsSkuDownloadableLinksHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  json: v.object({
    isGlobalScopeContent: v.optional(v.boolean()),
    link: DownloadableDataLinkInterfaceSchema,
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const getV1ProductsSkuDownloadableLinksSamplesHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  response: v.array(DownloadableDataSampleInterfaceSchema),
})

export const postV1ProductsSkuDownloadableLinksSamplesHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  json: v.object({
    isGlobalScopeContent: v.optional(v.boolean()),
    sample: DownloadableDataSampleInterfaceSchema,
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const putV1ProductsSkuDownloadableLinksSamplesIdHandler = defineHandler({
  param: v.object({ sku: v.string(), id: v.string() }),
  json: v.object({
    isGlobalScopeContent: v.optional(v.boolean()),
    sample: DownloadableDataSampleInterfaceSchema,
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const putV1ProductsSkuDownloadableLinksIdHandler = defineHandler({
  param: v.object({ sku: v.string(), id: v.string() }),
  json: v.object({
    isGlobalScopeContent: v.optional(v.boolean()),
    link: DownloadableDataLinkInterfaceSchema,
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const getV1ProductsSkuGroupPricesCustomerGroupIdTiersHandler = defineHandler({
  param: v.object({ sku: v.string(), customerGroupId: v.string() }),
  response: v.array(CatalogDataProductTierPriceInterfaceSchema),
})

export const deleteV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyHandler = defineHandler({
  param: v.object({
    sku: v.string(),
    customerGroupId: v.string(),
    qty: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.boolean(),
})

export const postV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyPricePriceHandler = defineHandler({
  param: v.object({
    sku: v.string(),
    customerGroupId: v.string(),
    price: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    qty: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.boolean(),
})

export const putV1ProductsSkuLinksHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  json: v.object({ entity: CatalogDataProductLinkInterfaceSchema }),
  response: v.boolean(),
})

export const postV1ProductsSkuLinksHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  json: v.object({ items: v.array(CatalogDataProductLinkInterfaceSchema) }),
  response: v.boolean(),
})

export const getV1ProductsSkuLinksTypeHandler = defineHandler({
  param: v.object({ sku: v.string(), type: v.string() }),
  response: v.array(CatalogDataProductLinkInterfaceSchema),
})

export const deleteV1ProductsSkuLinksTypeLinkedProductSkuHandler = defineHandler({
  param: v.object({ sku: v.string(), type: v.string(), linkedProductSku: v.string() }),
  response: v.boolean(),
})

export const getV1ProductsSkuMediaHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  response: v.array(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema),
})

export const postV1ProductsSkuMediaHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  json: v.object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('gallery entry ID')),
})

export const getV1ProductsSkuMediaEntryIdHandler = defineHandler({
  param: v.object({
    sku: v.string(),
    entryId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
})

export const putV1ProductsSkuMediaEntryIdHandler = defineHandler({
  param: v.object({ sku: v.string(), entryId: v.string() }),
  json: v.object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
  response: v.boolean(),
})

export const deleteV1ProductsSkuMediaEntryIdHandler = defineHandler({
  param: v.object({
    sku: v.string(),
    entryId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1ProductsSkuOptionsHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  response: v.array(CatalogDataProductCustomOptionInterfaceSchema),
})

export const getV1ProductsSkuOptionsOptionIdHandler = defineHandler({
  param: v.object({
    sku: v.string(),
    optionId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CatalogDataProductCustomOptionInterfaceSchema,
})

export const deleteV1ProductsSkuOptionsOptionIdHandler = defineHandler({
  param: v.object({
    sku: v.string(),
    optionId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const putV1ProductsSkuWebsitesHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  json: v.object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
  response: v.pipe(
    v.boolean(),
    v.description('will returned True if website successfully assigned to product'),
  ),
})

export const postV1ProductsSkuWebsitesHandler = defineHandler({
  param: v.object({ sku: v.string() }),
  json: v.object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
  response: v.pipe(
    v.boolean(),
    v.description('will returned True if website successfully assigned to product'),
  ),
})

export const deleteV1ProductsSkuWebsitesWebsiteIdHandler = defineHandler({
  param: v.object({
    sku: v.string(),
    websiteId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(
    v.boolean(),
    v.description('will returned True if website successfully unassigned from product'),
  ),
})

export const postV1RequisitionListsHandler = defineHandler({
  json: v.object({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema }),
  response: RequisitionListDataRequisitionListInterfaceSchema,
})

export const getV1ReturnsHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: RmaDataRmaSearchResultInterfaceSchema,
})

export const postV1ReturnsHandler = defineHandler({
  json: v.object({ rmaDataObject: RmaDataRmaInterfaceSchema }),
  response: RmaDataRmaInterfaceSchema,
})

export const getV1ReturnsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RmaDataRmaInterfaceSchema,
})

export const putV1ReturnsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ rmaDataObject: RmaDataRmaInterfaceSchema }),
  response: RmaDataRmaInterfaceSchema,
})

export const deleteV1ReturnsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ rmaDataObject: RmaDataRmaInterfaceSchema }),
  response: v.boolean(),
})

export const getV1ReturnsIdCommentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RmaDataCommentSearchResultInterfaceSchema,
})

export const postV1ReturnsIdCommentsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ data: RmaDataCommentInterfaceSchema }),
  response: v.boolean(),
})

export const getV1ReturnsIdLabelsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.string(),
})

export const getV1ReturnsIdTrackingNumbersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RmaDataTrackSearchResultInterfaceSchema,
})

export const postV1ReturnsIdTrackingNumbersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ track: RmaDataTrackInterfaceSchema }),
  response: v.boolean(),
})

export const deleteV1ReturnsIdTrackingNumbersTrackIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    trackId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1ReturnsAttributeMetadataHandler = defineHandler({
  response: v.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1ReturnsAttributeMetadataCustomHandler = defineHandler({
  query: v.partial(v.object({ dataObjectClassName: v.string() })),
  response: v.array(FrameworkMetadataObjectInterfaceSchema),
})

export const getV1ReturnsAttributeMetadataFormFormCodeHandler = defineHandler({
  param: v.object({ formCode: v.string() }),
  response: v.array(CustomerDataAttributeMetadataInterfaceSchema),
})

export const getV1ReturnsAttributeMetadataAttributeCodeHandler = defineHandler({
  param: v.object({ attributeCode: v.string() }),
  response: CustomerDataAttributeMetadataInterfaceSchema,
})

export const postV1RewardMineUseRewardHandler = defineHandler({ response: v.boolean() })

export const postV1SalesRulesHandler = defineHandler({
  json: v.object({ rule: SalesRuleDataRuleInterfaceSchema }),
  response: SalesRuleDataRuleInterfaceSchema,
})

export const getV1SalesRulesSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SalesRuleDataRuleSearchResultInterfaceSchema,
})

export const getV1SalesRulesRuleIdHandler = defineHandler({
  param: v.object({
    ruleId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SalesRuleDataRuleInterfaceSchema,
})

export const putV1SalesRulesRuleIdHandler = defineHandler({
  param: v.object({ ruleId: v.string() }),
  json: v.object({ rule: SalesRuleDataRuleInterfaceSchema }),
  response: SalesRuleDataRuleInterfaceSchema,
})

export const deleteV1SalesRulesRuleIdHandler = defineHandler({
  param: v.object({
    ruleId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const getV1SearchHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[requestName]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: FrameworkSearchSearchResultInterfaceSchema,
})

export const postV1SharedCatalogHandler = defineHandler({
  json: v.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
  response: v.pipe(v.number(), v.integer()),
})

export const getV1SharedCatalogIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SharedCatalogDataSearchResultsInterfaceSchema,
})

export const putV1SharedCatalogIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
  response: v.pipe(v.number(), v.integer()),
})

export const postV1SharedCatalogIdAssignCategoriesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ categories: v.array(CatalogDataCategoryInterfaceSchema) }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const postV1SharedCatalogIdAssignProductsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ products: v.array(CatalogDataProductInterfaceSchema) }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const getV1SharedCatalogIdCategoriesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(v.pipe(v.number(), v.integer())),
})

export const getV1SharedCatalogIdProductsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(v.string()),
})

export const postV1SharedCatalogIdUnassignCategoriesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ categories: v.array(CatalogDataCategoryInterfaceSchema) }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const postV1SharedCatalogIdUnassignProductsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ products: v.array(CatalogDataProductInterfaceSchema) }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const getV1SharedCatalogSharedCatalogIdHandler = defineHandler({
  param: v.object({
    sharedCatalogId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SharedCatalogDataSharedCatalogInterfaceSchema,
})

export const deleteV1SharedCatalogSharedCatalogIdHandler = defineHandler({
  param: v.object({
    sharedCatalogId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.boolean(), v.description('true on success')),
})

export const postV1SharedCatalogSharedCatalogIdAssignCompaniesHandler = defineHandler({
  param: v.object({
    sharedCatalogId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ companies: v.array(CompanyDataCompanyInterfaceSchema) }),
  response: v.boolean(),
})

export const getV1SharedCatalogSharedCatalogIdCompaniesHandler = defineHandler({
  param: v.object({
    sharedCatalogId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.string(),
})

export const postV1SharedCatalogSharedCatalogIdUnassignCompaniesHandler = defineHandler({
  param: v.object({
    sharedCatalogId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ companies: v.array(CompanyDataCompanyInterfaceSchema) }),
  response: v.boolean(),
})

export const postV1ShipmentIndexHandler = defineHandler({
  json: v.object({ entity: SalesDataShipmentInterfaceSchema }),
  response: SalesDataShipmentInterfaceSchema,
})

export const postV1ShipmentTrackHandler = defineHandler({
  json: v.object({ entity: SalesDataShipmentTrackInterfaceSchema }),
  response: SalesDataShipmentTrackInterfaceSchema,
})

export const deleteV1ShipmentTrackIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1ShipmentIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SalesDataShipmentInterfaceSchema,
})

export const getV1ShipmentIdCommentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SalesDataShipmentCommentSearchResultInterfaceSchema,
})

export const postV1ShipmentIdCommentsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ entity: SalesDataShipmentCommentInterfaceSchema }),
  response: SalesDataShipmentCommentInterfaceSchema,
})

export const postV1ShipmentIdEmailsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1ShipmentIdLabelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.string(), v.description('Shipment label.')),
})

export const getV1ShipmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SalesDataShipmentSearchResultInterfaceSchema,
})

export const getV1StockItemsLowStockIndexHandler = defineHandler({
  query: v.object({
    scopeId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    qty: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    currentPage: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: CatalogInventoryDataStockItemCollectionInterfaceSchema,
})

export const getV1StockItemsProductSkuHandler = defineHandler({
  param: v.object({ productSku: v.string() }),
  query: v.partial(
    v.object({
      scopeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CatalogInventoryDataStockItemInterfaceSchema,
})

export const getV1StockStatusesProductSkuHandler = defineHandler({
  param: v.object({ productSku: v.string() }),
  query: v.partial(
    v.object({
      scopeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CatalogInventoryDataStockStatusInterfaceSchema,
})

export const getV1StoreStoreConfigsHandler = defineHandler({
  query: v.partial(
    v.object({
      storeCodes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.array(StoreDataStoreConfigInterfaceSchema),
})

export const getV1StoreStoreGroupsHandler = defineHandler({
  response: v.array(StoreDataGroupInterfaceSchema),
})

export const getV1StoreStoreViewsHandler = defineHandler({
  response: v.array(StoreDataStoreInterfaceSchema),
})

export const getV1StoreWebsitesHandler = defineHandler({
  response: v.array(StoreDataWebsiteInterfaceSchema),
})

export const postV1TaxClassesHandler = defineHandler({
  json: v.object({ taxClass: TaxDataTaxClassInterfaceSchema }),
  response: v.pipe(v.string(), v.description('id for the newly created Tax class')),
})

export const getV1TaxClassesSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: TaxDataTaxClassSearchResultsInterfaceSchema,
})

export const putV1TaxClassesClassIdHandler = defineHandler({
  param: v.object({ classId: v.string() }),
  json: v.object({ taxClass: TaxDataTaxClassInterfaceSchema }),
  response: v.pipe(v.string(), v.description('id for the newly created Tax class')),
})

export const getV1TaxClassesTaxClassIdHandler = defineHandler({
  param: v.object({
    taxClassId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TaxDataTaxClassInterfaceSchema,
})

export const deleteV1TaxClassesTaxClassIdHandler = defineHandler({
  param: v.object({
    taxClassId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(
    v.boolean(),
    v.description('True if the tax class was deleted, false otherwise'),
  ),
})

export const putV1TaxRatesHandler = defineHandler({
  json: v.object({ taxRate: TaxDataTaxRateInterfaceSchema }),
  response: TaxDataTaxRateInterfaceSchema,
})

export const postV1TaxRatesHandler = defineHandler({
  json: v.object({ taxRate: TaxDataTaxRateInterfaceSchema }),
  response: TaxDataTaxRateInterfaceSchema,
})

export const getV1TaxRatesSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: TaxDataTaxRateSearchResultsInterfaceSchema,
})

export const getV1TaxRatesRateIdHandler = defineHandler({
  param: v.object({
    rateId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TaxDataTaxRateInterfaceSchema,
})

export const deleteV1TaxRatesRateIdHandler = defineHandler({
  param: v.object({
    rateId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const putV1TaxRulesHandler = defineHandler({
  json: v.object({ rule: TaxDataTaxRuleInterfaceSchema }),
  response: TaxDataTaxRuleInterfaceSchema,
})

export const postV1TaxRulesHandler = defineHandler({
  json: v.object({ rule: TaxDataTaxRuleInterfaceSchema }),
  response: TaxDataTaxRuleInterfaceSchema,
})

export const getV1TaxRulesSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: TaxDataTaxRuleSearchResultsInterfaceSchema,
})

export const getV1TaxRulesRuleIdHandler = defineHandler({
  param: v.object({
    ruleId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TaxDataTaxRuleInterfaceSchema,
})

export const deleteV1TaxRulesRuleIdHandler = defineHandler({
  param: v.object({
    ruleId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const getV1TeamIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CompanyDataTeamSearchResultsInterfaceSchema,
})

export const postV1TeamCompanyIdHandler = defineHandler({
  param: v.object({
    companyId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ team: CompanyDataTeamInterfaceSchema }),
})

export const getV1TeamTeamIdHandler = defineHandler({
  param: v.object({
    teamId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CompanyDataTeamInterfaceSchema,
})

export const putV1TeamTeamIdHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: v.object({ team: CompanyDataTeamInterfaceSchema }),
  response: v.boolean(),
})

export const deleteV1TeamTeamIdHandler = defineHandler({
  param: v.object({
    teamId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const putV1TemandoRmaRmaIdShipmentsHandler = defineHandler({
  param: v.object({
    rmaId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ returnShipmentIds: v.array(v.string()) }),
  response: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of successfully assigned shipment IDs.'),
  ),
})

export const getV1TransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
      'searchCriteria[sortOrders][0][field]': v.string(),
      'searchCriteria[sortOrders][0][direction]': v.string(),
      'searchCriteria[pageSize]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'searchCriteria[currentPage]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SalesDataTransactionSearchResultInterfaceSchema,
})

export const getV1TransactionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SalesDataTransactionInterfaceSchema,
})

export const postV1WorldpayGuestCartsCartIdPaymentInformationHandler = defineHandler({
  param: v.object({ cartId: v.string() }),
  json: v.object({
    billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
    email: v.string(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  response: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')),
})
