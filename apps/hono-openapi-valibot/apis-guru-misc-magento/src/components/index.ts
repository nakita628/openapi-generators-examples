import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AnalyticsDataLinkInterfaceSchema = v.pipe(
  v.pipe(
    v.object({ initialization_vector: v.string(), url: v.string() }),
    v.description(
      'Interface LinkInterface Represents link with collected data and initialized vector for decryption.',
    ),
  ),
  v.metadata({ ref: 'analytics-data-link-interface' }),
)

export type AnalyticsDataLinkInterface = v.InferOutput<typeof AnalyticsDataLinkInterfaceSchema>

export const AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\BulkSummaryInterface',
    ),
  ),
  v.metadata({ ref: 'asynchronous-operations-data-bulk-summary-extension-interface' }),
)

export type AsynchronousOperationsDataBulkSummaryExtensionInterface = v.InferOutput<
  typeof AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema
>

export const AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      error_code: v.pipe(v.pipe(v.number(), v.integer()), v.description('Error code')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id')),
      result_message: v.pipe(v.string(), v.description('Result message')),
      status: v.pipe(v.pipe(v.number(), v.integer()), v.description('Operation status')),
    }),
    v.description(
      "Getter Class OperationsStatusInterface Instead of OperationInterface this class don't provide all operation data and not responsive to set any data, just to get operation data without serialized_data and result_serialized_data",
    ),
  ),
  v.metadata({ ref: 'asynchronous-operations-data-summary-operation-status-interface' }),
)

export type AsynchronousOperationsDataSummaryOperationStatusInterface = v.InferOutput<
  typeof AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema
>

export const AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      bulk_id: v.pipe(v.string(), v.description('Bulk uuid')),
      description: v.pipe(v.string(), v.description('Bulk description')),
      extension_attributes: v.optional(
        AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema,
      ),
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
  ),
  v.metadata({ ref: 'asynchronous-operations-data-bulk-operations-status-interface' }),
)

export type AsynchronousOperationsDataBulkOperationsStatusInterface = v.InferOutput<
  typeof AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema
>

export const AsynchronousOperationsDataOperationExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\OperationInterface',
    ),
  ),
  v.metadata({ ref: 'asynchronous-operations-data-operation-extension-interface' }),
)

export type AsynchronousOperationsDataOperationExtensionInterface = v.InferOutput<
  typeof AsynchronousOperationsDataOperationExtensionInterfaceSchema
>

export const AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'asynchronous-operations-data-detailed-operation-status-interface' }),
)

export type AsynchronousOperationsDataDetailedOperationStatusInterface = v.InferOutput<
  typeof AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema
>

export const AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      bulk_id: v.pipe(v.string(), v.description('Bulk uuid')),
      description: v.pipe(v.string(), v.description('Bulk description')),
      extension_attributes: v.optional(
        AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema,
      ),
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
  ),
  v.metadata({ ref: 'asynchronous-operations-data-detailed-bulk-operations-status-interface' }),
)

export type AsynchronousOperationsDataDetailedBulkOperationsStatusInterface = v.InferOutput<
  typeof AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema
>

export const BundleDataBundleOptionExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\BundleOptionInterface',
    ),
  ),
  v.metadata({ ref: 'bundle-data-bundle-option-extension-interface' }),
)

export type BundleDataBundleOptionExtensionInterface = v.InferOutput<
  typeof BundleDataBundleOptionExtensionInterfaceSchema
>

export const BundleDataBundleOptionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'bundle-data-bundle-option-interface' }),
)

export type BundleDataBundleOptionInterface = v.InferOutput<
  typeof BundleDataBundleOptionInterfaceSchema
>

export const BundleDataLinkExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\LinkInterface'),
  ),
  v.metadata({ ref: 'bundle-data-link-extension-interface' }),
)

export type BundleDataLinkExtensionInterface = v.InferOutput<
  typeof BundleDataLinkExtensionInterfaceSchema
>

export const BundleDataLinkInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'bundle-data-link-interface' }),
)

export type BundleDataLinkInterface = v.InferOutput<typeof BundleDataLinkInterfaceSchema>

export const BundleDataOptionExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionInterface',
    ),
  ),
  v.metadata({ ref: 'bundle-data-option-extension-interface' }),
)

export type BundleDataOptionExtensionInterface = v.InferOutput<
  typeof BundleDataOptionExtensionInterfaceSchema
>

export const BundleDataOptionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        extension_attributes: BundleDataOptionExtensionInterfaceSchema,
        option_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Option id')),
        position: v.pipe(v.pipe(v.number(), v.integer()), v.description('Option position')),
        product_links: v.pipe(
          v.array(BundleDataLinkInterfaceSchema),
          v.description('Product links'),
        ),
        required: v.pipe(v.boolean(), v.description('Is required option')),
        sku: v.pipe(v.string(), v.description('Product sku')),
        title: v.pipe(v.string(), v.description('Option title')),
        type: v.pipe(v.string(), v.description('Input type')),
      }),
    ),
    v.description('Interface OptionInterface'),
  ),
  v.metadata({ ref: 'bundle-data-option-interface' }),
)

export type BundleDataOptionInterface = v.InferOutput<typeof BundleDataOptionInterfaceSchema>

export const BundleDataOptionTypeExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionTypeInterface',
    ),
  ),
  v.metadata({ ref: 'bundle-data-option-type-extension-interface' }),
)

export type BundleDataOptionTypeExtensionInterface = v.InferOutput<
  typeof BundleDataOptionTypeExtensionInterfaceSchema
>

export const BundleDataOptionTypeInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(v.string(), v.description('Type code')),
      extension_attributes: v.optional(BundleDataOptionTypeExtensionInterfaceSchema),
      label: v.pipe(v.string(), v.description('Type label')),
    }),
    v.description('Interface OptionTypeInterface'),
  ),
  v.metadata({ ref: 'bundle-data-option-type-interface' }),
)

export type BundleDataOptionTypeInterface = v.InferOutput<
  typeof BundleDataOptionTypeInterfaceSchema
>

export const CatalogDataBasePriceExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\BasePriceInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-base-price-extension-interface' }),
)

export type CatalogDataBasePriceExtensionInterface = v.InferOutput<
  typeof CatalogDataBasePriceExtensionInterfaceSchema
>

export const CatalogDataBasePriceInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(CatalogDataBasePriceExtensionInterfaceSchema),
      price: v.pipe(v.number(), v.description('Price.')),
      sku: v.pipe(v.string(), v.description('SKU.')),
      store_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Store id.')),
    }),
    v.description('Price interface.'),
  ),
  v.metadata({ ref: 'catalog-data-base-price-interface' }),
)

export type CatalogDataBasePriceInterface = v.InferOutput<
  typeof CatalogDataBasePriceInterfaceSchema
>

export const FrameworkAttributeInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      attribute_code: v.pipe(v.string(), v.description('Attribute code')),
      value: v.pipe(v.string(), v.description('Attribute value')),
    }),
    v.description('Interface for custom attribute value.'),
  ),
  v.metadata({ ref: 'framework-attribute-interface' }),
)

export type FrameworkAttributeInterface = v.InferOutput<typeof FrameworkAttributeInterfaceSchema>

export const CatalogDataEavAttributeExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\EavAttributeInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-eav-attribute-extension-interface' }),
)

export type CatalogDataEavAttributeExtensionInterface = v.InferOutput<
  typeof CatalogDataEavAttributeExtensionInterfaceSchema
>

export const EavDataAttributeFrontendLabelInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        label: v.pipe(v.string(), v.description('Option label')),
        store_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Store id')),
      }),
    ),
    v.description('Interface AttributeFrontendLabelInterface'),
  ),
  v.metadata({ ref: 'eav-data-attribute-frontend-label-interface' }),
)

export type EavDataAttributeFrontendLabelInterface = v.InferOutput<
  typeof EavDataAttributeFrontendLabelInterfaceSchema
>

export const EavDataAttributeOptionLabelInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        label: v.pipe(v.string(), v.description('Option label')),
        store_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Store id')),
      }),
    ),
    v.description('Interface AttributeOptionLabelInterface'),
  ),
  v.metadata({ ref: 'eav-data-attribute-option-label-interface' }),
)

export type EavDataAttributeOptionLabelInterface = v.InferOutput<
  typeof EavDataAttributeOptionLabelInterfaceSchema
>

export const EavDataAttributeOptionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      is_default: v.optional(v.pipe(v.boolean(), v.description('Default'))),
      label: v.pipe(v.string(), v.description('Option label')),
      sort_order: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Option order')),
      ),
      store_labels: v.optional(
        v.pipe(
          v.array(EavDataAttributeOptionLabelInterfaceSchema),
          v.description('Option label for store scopes'),
        ),
      ),
      value: v.pipe(v.string(), v.description('Option value')),
    }),
    v.description('Created from:'),
  ),
  v.metadata({ ref: 'eav-data-attribute-option-interface' }),
)

export type EavDataAttributeOptionInterface = v.InferOutput<
  typeof EavDataAttributeOptionInterfaceSchema
>

export const EavDataAttributeValidationRuleInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.pipe(v.string(), v.description('Object key')),
      value: v.pipe(v.string(), v.description('Object value')),
    }),
    v.description('Interface AttributeValidationRuleInterface'),
  ),
  v.metadata({ ref: 'eav-data-attribute-validation-rule-interface' }),
)

export type EavDataAttributeValidationRuleInterface = v.InferOutput<
  typeof EavDataAttributeValidationRuleInterfaceSchema
>

export const CatalogDataCategoryAttributeInterfaceSchema = v.pipe(
  v.pipe(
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
      default_value: v.optional(
        v.pipe(v.string(), v.description('Default value for the element.')),
      ),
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
      is_filterable: v.optional(
        v.pipe(v.boolean(), v.description('It used in layered navigation')),
      ),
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
      is_visible: v.optional(
        v.pipe(v.boolean(), v.description('Attribute is visible on frontend.')),
      ),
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
  ),
  v.metadata({ ref: 'catalog-data-category-attribute-interface' }),
)

export type CatalogDataCategoryAttributeInterface = v.InferOutput<
  typeof CatalogDataCategoryAttributeInterfaceSchema
>

export const FrameworkFilterSchema = v.pipe(
  v.pipe(
    v.object({
      condition_type: v.optional(v.pipe(v.string(), v.description('Condition type'))),
      field: v.pipe(v.string(), v.description('Field')),
      value: v.pipe(v.string(), v.description('Value')),
    }),
    v.description('Filter which can be used by any methods from service layer.'),
  ),
  v.metadata({ ref: 'framework-filter' }),
)

export type FrameworkFilter = v.InferOutput<typeof FrameworkFilterSchema>

export const FrameworkSearchFilterGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filters: v.pipe(
          v.array(FrameworkFilterSchema),
          v.description('A list of filters in this group'),
        ),
      }),
    ),
    v.description('Groups two or more filters together using a logical OR'),
  ),
  v.metadata({ ref: 'framework-search-filter-group' }),
)

export type FrameworkSearchFilterGroup = v.InferOutput<typeof FrameworkSearchFilterGroupSchema>

export const FrameworkSortOrderSchema = v.pipe(
  v.pipe(
    v.object({
      direction: v.pipe(v.string(), v.description('Sorting direction.')),
      field: v.pipe(v.string(), v.description('Sorting field.')),
    }),
    v.description('Data object for sort order.'),
  ),
  v.metadata({ ref: 'framework-sort-order' }),
)

export type FrameworkSortOrder = v.InferOutput<typeof FrameworkSortOrderSchema>

export const FrameworkSearchCriteriaInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'framework-search-criteria-interface' }),
)

export type FrameworkSearchCriteriaInterface = v.InferOutput<
  typeof FrameworkSearchCriteriaInterfaceSchema
>

export const CatalogDataCategoryAttributeSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(
        v.array(CatalogDataCategoryAttributeInterfaceSchema),
        v.description('Attributes list.'),
      ),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'catalog-data-category-attribute-search-results-interface' }),
)

export type CatalogDataCategoryAttributeSearchResultsInterface = v.InferOutput<
  typeof CatalogDataCategoryAttributeSearchResultsInterfaceSchema
>

export const CatalogDataCategoryExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-category-extension-interface' }),
)

export type CatalogDataCategoryExtensionInterface = v.InferOutput<
  typeof CatalogDataCategoryExtensionInterfaceSchema
>

export const CatalogDataCategoryInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-data-category-interface' }),
)

export type CatalogDataCategoryInterface = v.InferOutput<typeof CatalogDataCategoryInterfaceSchema>

export const CatalogDataCategoryLinkExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryLinkInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-category-link-extension-interface' }),
)

export type CatalogDataCategoryLinkExtensionInterface = v.InferOutput<
  typeof CatalogDataCategoryLinkExtensionInterfaceSchema
>

export const CatalogDataCategoryLinkInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      category_id: v.pipe(v.string(), v.description('Category id')),
      extension_attributes: v.optional(CatalogDataCategoryLinkExtensionInterfaceSchema),
      position: v.optional(v.pipe(v.number(), v.integer())),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'catalog-data-category-link-interface' }),
)

export type CatalogDataCategoryLinkInterface = v.InferOutput<
  typeof CatalogDataCategoryLinkInterfaceSchema
>

export const CatalogDataCategoryProductLinkExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryProductLinkInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-category-product-link-extension-interface' }),
)

export type CatalogDataCategoryProductLinkExtensionInterface = v.InferOutput<
  typeof CatalogDataCategoryProductLinkExtensionInterfaceSchema
>

export const CatalogDataCategoryProductLinkInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      category_id: v.pipe(v.string(), v.description('Category id')),
      extension_attributes: v.optional(CatalogDataCategoryProductLinkExtensionInterfaceSchema),
      position: v.optional(v.pipe(v.number(), v.integer())),
      sku: v.optional(v.string()),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'catalog-data-category-product-link-interface' }),
)

export type CatalogDataCategoryProductLinkInterface = v.InferOutput<
  typeof CatalogDataCategoryProductLinkInterfaceSchema
>

export const CatalogDataCategorySearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(CatalogDataCategoryInterfaceSchema), v.description('Categories')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'catalog-data-category-search-results-interface' }),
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
    ),
    v.metadata({ ref: 'catalog-data-category-tree-interface' }),
  )

export type CatalogDataCategoryTreeInterface = v.InferOutput<
  typeof CatalogDataCategoryTreeInterfaceSchema
>

export const CatalogDataCostExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CostInterface'),
  ),
  v.metadata({ ref: 'catalog-data-cost-extension-interface' }),
)

export type CatalogDataCostExtensionInterface = v.InferOutput<
  typeof CatalogDataCostExtensionInterfaceSchema
>

export const CatalogDataCostInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      cost: v.pipe(v.number(), v.description('Cost value.')),
      extension_attributes: v.optional(CatalogDataCostExtensionInterfaceSchema),
      sku: v.pipe(v.string(), v.description('SKU.')),
      store_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Store id.')),
    }),
    v.description('Cost interface.'),
  ),
  v.metadata({ ref: 'catalog-data-cost-interface' }),
)

export type CatalogDataCostInterface = v.InferOutput<typeof CatalogDataCostInterfaceSchema>

export const FrameworkDataImageContentInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      base64_encoded_data: v.pipe(v.string(), v.description('Media data (base64 encoded content)')),
      name: v.pipe(v.string(), v.description('Image name')),
      type: v.pipe(v.string(), v.description('MIME type')),
    }),
    v.description('Image Content data interface'),
  ),
  v.metadata({ ref: 'framework-data-image-content-interface' }),
)

export type FrameworkDataImageContentInterface = v.InferOutput<
  typeof FrameworkDataImageContentInterfaceSchema
>

export const CatalogDataCustomOptionExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ file_info: FrameworkDataImageContentInterfaceSchema })),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CustomOptionInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-custom-option-extension-interface' }),
)

export type CatalogDataCustomOptionExtensionInterface = v.InferOutput<
  typeof CatalogDataCustomOptionExtensionInterfaceSchema
>

export const CatalogDataCustomOptionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(CatalogDataCustomOptionExtensionInterfaceSchema),
      option_id: v.pipe(v.string(), v.description('Option id')),
      option_value: v.pipe(v.string(), v.description('Option value')),
    }),
    v.description('Interface CustomOptionInterface'),
  ),
  v.metadata({ ref: 'catalog-data-custom-option-interface' }),
)

export type CatalogDataCustomOptionInterface = v.InferOutput<
  typeof CatalogDataCustomOptionInterfaceSchema
>

export const CatalogDataPriceUpdateResultExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-price-update-result-extension-interface' }),
)

export type CatalogDataPriceUpdateResultExtensionInterface = v.InferOutput<
  typeof CatalogDataPriceUpdateResultExtensionInterfaceSchema
>

export const CatalogDataPriceUpdateResultInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-data-price-update-result-interface' }),
)

export type CatalogDataPriceUpdateResultInterface = v.InferOutput<
  typeof CatalogDataPriceUpdateResultInterfaceSchema
>

export const CatalogDataProductAttributeInterfaceSchema = v.pipe(
  v.pipe(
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
      default_value: v.optional(
        v.pipe(v.string(), v.description('Default value for the element.')),
      ),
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
      is_filterable: v.optional(
        v.pipe(v.boolean(), v.description('It used in layered navigation')),
      ),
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
      is_visible: v.optional(
        v.pipe(v.boolean(), v.description('Attribute is visible on frontend.')),
      ),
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
  ),
  v.metadata({ ref: 'catalog-data-product-attribute-interface' }),
)

export type CatalogDataProductAttributeInterface = v.InferOutput<
  typeof CatalogDataProductAttributeInterfaceSchema
>

export const FrameworkDataVideoContentInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      media_type: v.pipe(v.string(), v.description('MIME type')),
      video_description: v.pipe(v.string(), v.description('Video Description')),
      video_metadata: v.pipe(v.string(), v.description('Metadata')),
      video_provider: v.pipe(v.string(), v.description('Provider')),
      video_title: v.pipe(v.string(), v.description('Title')),
      video_url: v.pipe(v.string(), v.description('Video URL')),
    }),
    v.description('Video Content data interface'),
  ),
  v.metadata({ ref: 'framework-data-video-content-interface' }),
)

export type FrameworkDataVideoContentInterface = v.InferOutput<
  typeof FrameworkDataVideoContentInterfaceSchema
>

export const CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ video_content: FrameworkDataVideoContentInterfaceSchema })),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeMediaGalleryEntryInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-product-attribute-media-gallery-entry-extension-interface' }),
)

export type CatalogDataProductAttributeMediaGalleryEntryExtensionInterface = v.InferOutput<
  typeof CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema
>

export const CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-data-product-attribute-media-gallery-entry-interface' }),
)

export type CatalogDataProductAttributeMediaGalleryEntryInterface = v.InferOutput<
  typeof CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema
>

export const CatalogDataProductAttributeSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(
        v.array(CatalogDataProductAttributeInterfaceSchema),
        v.description('Attributes list.'),
      ),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'catalog-data-product-attribute-search-results-interface' }),
)

export type CatalogDataProductAttributeSearchResultsInterface = v.InferOutput<
  typeof CatalogDataProductAttributeSearchResultsInterfaceSchema
>

export const CatalogDataProductAttributeTypeExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeTypeInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-product-attribute-type-extension-interface' }),
)

export type CatalogDataProductAttributeTypeExtensionInterface = v.InferOutput<
  typeof CatalogDataProductAttributeTypeExtensionInterfaceSchema
>

export const CatalogDataProductAttributeTypeInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(CatalogDataProductAttributeTypeExtensionInterfaceSchema),
      label: v.pipe(v.string(), v.description('Type label')),
      value: v.pipe(v.string(), v.description('Value')),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'catalog-data-product-attribute-type-interface' }),
)

export type CatalogDataProductAttributeTypeInterface = v.InferOutput<
  typeof CatalogDataProductAttributeTypeInterfaceSchema
>

export const CatalogDataProductCustomOptionExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ vertex_flex_field: v.string() })),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-product-custom-option-extension-interface' }),
)

export type CatalogDataProductCustomOptionExtensionInterface = v.InferOutput<
  typeof CatalogDataProductCustomOptionExtensionInterfaceSchema
>

export const CatalogDataProductCustomOptionValuesInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-data-product-custom-option-values-interface' }),
)

export type CatalogDataProductCustomOptionValuesInterface = v.InferOutput<
  typeof CatalogDataProductCustomOptionValuesInterfaceSchema
>

export const CatalogDataProductCustomOptionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-data-product-custom-option-interface' }),
)

export type CatalogDataProductCustomOptionInterface = v.InferOutput<
  typeof CatalogDataProductCustomOptionInterfaceSchema
>

export const CatalogDataProductCustomOptionTypeExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionTypeInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-product-custom-option-type-extension-interface' }),
)

export type CatalogDataProductCustomOptionTypeExtensionInterface = v.InferOutput<
  typeof CatalogDataProductCustomOptionTypeExtensionInterfaceSchema
>

export const CatalogDataProductCustomOptionTypeInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(v.string(), v.description('Option type code')),
      extension_attributes: v.optional(CatalogDataProductCustomOptionTypeExtensionInterfaceSchema),
      group: v.pipe(v.string(), v.description('Option type group')),
      label: v.pipe(v.string(), v.description('Option type label')),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'catalog-data-product-custom-option-type-interface' }),
)

export type CatalogDataProductCustomOptionTypeInterface = v.InferOutput<
  typeof CatalogDataProductCustomOptionTypeInterfaceSchema
>

export const ConfigurableProductDataOptionExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionInterface',
    ),
  ),
  v.metadata({ ref: 'configurable-product-data-option-extension-interface' }),
)

export type ConfigurableProductDataOptionExtensionInterface = v.InferOutput<
  typeof ConfigurableProductDataOptionExtensionInterfaceSchema
>

export const ConfigurableProductDataOptionValueExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionValueInterface',
    ),
  ),
  v.metadata({ ref: 'configurable-product-data-option-value-extension-interface' }),
)

export type ConfigurableProductDataOptionValueExtensionInterface = v.InferOutput<
  typeof ConfigurableProductDataOptionValueExtensionInterfaceSchema
>

export const ConfigurableProductDataOptionValueInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(ConfigurableProductDataOptionValueExtensionInterfaceSchema),
      value_index: v.pipe(v.number(), v.integer()),
    }),
    v.description('Interface OptionValueInterface'),
  ),
  v.metadata({ ref: 'configurable-product-data-option-value-interface' }),
)

export type ConfigurableProductDataOptionValueInterface = v.InferOutput<
  typeof ConfigurableProductDataOptionValueInterfaceSchema
>

export const ConfigurableProductDataOptionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'configurable-product-data-option-interface' }),
)

export type ConfigurableProductDataOptionInterface = v.InferOutput<
  typeof ConfigurableProductDataOptionInterfaceSchema
>

export const DownloadableDataLinkExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\LinkInterface',
    ),
  ),
  v.metadata({ ref: 'downloadable-data-link-extension-interface' }),
)

export type DownloadableDataLinkExtensionInterface = v.InferOutput<
  typeof DownloadableDataLinkExtensionInterfaceSchema
>

export const DownloadableDataFileContentExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\File\\ContentInterface',
    ),
  ),
  v.metadata({ ref: 'downloadable-data-file-content-extension-interface' }),
)

export type DownloadableDataFileContentExtensionInterface = v.InferOutput<
  typeof DownloadableDataFileContentExtensionInterfaceSchema
>

export const DownloadableDataFileContentInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(DownloadableDataFileContentExtensionInterfaceSchema),
      file_data: v.pipe(v.string(), v.description('Data (base64 encoded content)')),
      name: v.pipe(v.string(), v.description('File name')),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'downloadable-data-file-content-interface' }),
)

export type DownloadableDataFileContentInterface = v.InferOutput<
  typeof DownloadableDataFileContentInterfaceSchema
>

export const DownloadableDataLinkInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(DownloadableDataLinkExtensionInterfaceSchema),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Sample(or link) id'))),
      is_shareable: v.pipe(v.pipe(v.number(), v.integer()), v.description('Shareable status')),
      link_file: v.optional(v.pipe(v.string(), v.description('relative file path'))),
      link_file_content: v.optional(DownloadableDataFileContentInterfaceSchema),
      link_type: v.string(),
      link_url: v.optional(
        v.pipe(v.string(), v.description("Link url or null when type is 'file'")),
      ),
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
  ),
  v.metadata({ ref: 'downloadable-data-link-interface' }),
)

export type DownloadableDataLinkInterface = v.InferOutput<
  typeof DownloadableDataLinkInterfaceSchema
>

export const DownloadableDataSampleExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\SampleInterface',
    ),
  ),
  v.metadata({ ref: 'downloadable-data-sample-extension-interface' }),
)

export type DownloadableDataSampleExtensionInterface = v.InferOutput<
  typeof DownloadableDataSampleExtensionInterfaceSchema
>

export const DownloadableDataSampleInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'downloadable-data-sample-interface' }),
)

export type DownloadableDataSampleInterface = v.InferOutput<
  typeof DownloadableDataSampleInterfaceSchema
>

export const GiftCardDataGiftcardAmountExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftcardAmountInterface',
    ),
  ),
  v.metadata({ ref: 'gift-card-data-giftcard-amount-extension-interface' }),
)

export type GiftCardDataGiftcardAmountExtensionInterface = v.InferOutput<
  typeof GiftCardDataGiftcardAmountExtensionInterfaceSchema
>

export const GiftCardDataGiftcardAmountInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'gift-card-data-giftcard-amount-interface' }),
)

export type GiftCardDataGiftcardAmountInterface = v.InferOutput<
  typeof GiftCardDataGiftcardAmountInterfaceSchema
>

export const CatalogInventoryDataStockItemExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockItemInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-inventory-data-stock-item-extension-interface' }),
)

export type CatalogInventoryDataStockItemExtensionInterface = v.InferOutput<
  typeof CatalogInventoryDataStockItemExtensionInterfaceSchema
>

export const CatalogInventoryDataStockItemInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-inventory-data-stock-item-interface' }),
)

export type CatalogInventoryDataStockItemInterface = v.InferOutput<
  typeof CatalogInventoryDataStockItemInterfaceSchema
>

export const CatalogDataProductExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-data-product-extension-interface' }),
)

export type CatalogDataProductExtensionInterface = v.InferOutput<
  typeof CatalogDataProductExtensionInterfaceSchema
>

export const CatalogDataProductLinkExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ qty: v.number() })),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-product-link-extension-interface' }),
)

export type CatalogDataProductLinkExtensionInterface = v.InferOutput<
  typeof CatalogDataProductLinkExtensionInterfaceSchema
>

export const CatalogDataProductLinkInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-data-product-link-interface' }),
)

export type CatalogDataProductLinkInterface = v.InferOutput<
  typeof CatalogDataProductLinkInterfaceSchema
>

export const CatalogDataProductTierPriceExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ percentage_value: v.number(), website_id: v.pipe(v.number(), v.integer()) }),
    ),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTierPriceInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-product-tier-price-extension-interface' }),
)

export type CatalogDataProductTierPriceExtensionInterface = v.InferOutput<
  typeof CatalogDataProductTierPriceExtensionInterfaceSchema
>

export const CatalogDataProductTierPriceInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      customer_group_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Customer group id'),
      ),
      extension_attributes: v.optional(CatalogDataProductTierPriceExtensionInterfaceSchema),
      qty: v.pipe(v.number(), v.description('Tier qty')),
      value: v.pipe(v.number(), v.description('Price value')),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'catalog-data-product-tier-price-interface' }),
)

export type CatalogDataProductTierPriceInterface = v.InferOutput<
  typeof CatalogDataProductTierPriceInterfaceSchema
>

export const CatalogDataProductInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-data-product-interface' }),
)

export type CatalogDataProductInterface = v.InferOutput<typeof CatalogDataProductInterfaceSchema>

export const CatalogDataProductLinkAttributeExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkAttributeInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-product-link-attribute-extension-interface' }),
)

export type CatalogDataProductLinkAttributeExtensionInterface = v.InferOutput<
  typeof CatalogDataProductLinkAttributeExtensionInterfaceSchema
>

export const CatalogDataProductLinkAttributeInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(v.string(), v.description('Attribute code')),
      extension_attributes: v.optional(CatalogDataProductLinkAttributeExtensionInterfaceSchema),
      type: v.pipe(v.string(), v.description('Attribute type')),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'catalog-data-product-link-attribute-interface' }),
)

export type CatalogDataProductLinkAttributeInterface = v.InferOutput<
  typeof CatalogDataProductLinkAttributeInterfaceSchema
>

export const CatalogDataProductLinkTypeExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkTypeInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-product-link-type-extension-interface' }),
)

export type CatalogDataProductLinkTypeExtensionInterface = v.InferOutput<
  typeof CatalogDataProductLinkTypeExtensionInterfaceSchema
>

export const CatalogDataProductLinkTypeInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.description('Link type code')),
      extension_attributes: v.optional(CatalogDataProductLinkTypeExtensionInterfaceSchema),
      name: v.pipe(v.string(), v.description('Link type name')),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'catalog-data-product-link-type-interface' }),
)

export type CatalogDataProductLinkTypeInterface = v.InferOutput<
  typeof CatalogDataProductLinkTypeInterfaceSchema
>

export const ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\ConfigurableItemOptionValueInterface',
    ),
  ),
  v.metadata({
    ref: 'configurable-product-data-configurable-item-option-value-extension-interface',
  }),
)

export type ConfigurableProductDataConfigurableItemOptionValueExtensionInterface = v.InferOutput<
  typeof ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema
>

export const ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(
        ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema,
      ),
      option_id: v.pipe(v.string(), v.description('Option SKU')),
      option_value: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Item id'))),
    }),
    v.description('Interface ConfigurableItemOptionValueInterface'),
  ),
  v.metadata({ ref: 'configurable-product-data-configurable-item-option-value-interface' }),
)

export type ConfigurableProductDataConfigurableItemOptionValueInterface = v.InferOutput<
  typeof ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema
>

export const DownloadableDataDownloadableOptionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      downloadable_links: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('The list of downloadable links'),
      ),
    }),
    v.description('Downloadable Option'),
  ),
  v.metadata({ ref: 'downloadable-data-downloadable-option-interface' }),
)

export type DownloadableDataDownloadableOptionInterface = v.InferOutput<
  typeof DownloadableDataDownloadableOptionInterfaceSchema
>

export const GiftCardDataGiftCardOptionExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftCardOptionInterface',
    ),
  ),
  v.metadata({ ref: 'gift-card-data-gift-card-option-extension-interface' }),
)

export type GiftCardDataGiftCardOptionExtensionInterface = v.InferOutput<
  typeof GiftCardDataGiftCardOptionExtensionInterfaceSchema
>

export const GiftCardDataGiftCardOptionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'gift-card-data-gift-card-option-interface' }),
)

export type GiftCardDataGiftCardOptionInterface = v.InferOutput<
  typeof GiftCardDataGiftCardOptionInterfaceSchema
>

export const CatalogDataProductOptionExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-data-product-option-extension-interface' }),
)

export type CatalogDataProductOptionExtensionInterface = v.InferOutput<
  typeof CatalogDataProductOptionExtensionInterfaceSchema
>

export const CatalogDataProductOptionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ extension_attributes: CatalogDataProductOptionExtensionInterfaceSchema })),
    v.description('Product option interface'),
  ),
  v.metadata({ ref: 'catalog-data-product-option-interface' }),
)

export type CatalogDataProductOptionInterface = v.InferOutput<
  typeof CatalogDataProductOptionInterfaceSchema
>

export const CatalogDataProductRenderButtonExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ButtonInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-product-render-button-extension-interface' }),
)

export type CatalogDataProductRenderButtonExtensionInterface = v.InferOutput<
  typeof CatalogDataProductRenderButtonExtensionInterfaceSchema
>

export const CatalogDataProductRenderButtonInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-data-product-render-button-interface' }),
)

export type CatalogDataProductRenderButtonInterface = v.InferOutput<
  typeof CatalogDataProductRenderButtonInterfaceSchema
>

export const CatalogDataProductRenderExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        review_html: v.string(),
        wishlist_button: CatalogDataProductRenderButtonInterfaceSchema,
      }),
    ),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRenderInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-product-render-extension-interface' }),
)

export type CatalogDataProductRenderExtensionInterface = v.InferOutput<
  typeof CatalogDataProductRenderExtensionInterfaceSchema
>

export const CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\FormattedPriceInfoInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-product-render-formatted-price-info-extension-interface' }),
)

export type CatalogDataProductRenderFormattedPriceInfoExtensionInterface = v.InferOutput<
  typeof CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema
>

export const CatalogDataProductRenderFormattedPriceInfoInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-data-product-render-formatted-price-info-interface' }),
)

export type CatalogDataProductRenderFormattedPriceInfoInterface = v.InferOutput<
  typeof CatalogDataProductRenderFormattedPriceInfoInterfaceSchema
>

export const CatalogDataProductRenderImageExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ImageInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-product-render-image-extension-interface' }),
)

export type CatalogDataProductRenderImageExtensionInterface = v.InferOutput<
  typeof CatalogDataProductRenderImageExtensionInterfaceSchema
>

export const CatalogDataProductRenderImageInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-data-product-render-image-interface' }),
)

export type CatalogDataProductRenderImageInterface = v.InferOutput<
  typeof CatalogDataProductRenderImageInterfaceSchema
>

export const MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Msrp\\Api\\Data\\ProductRender\\MsrpPriceInfoInterface',
    ),
  ),
  v.metadata({ ref: 'msrp-data-product-render-msrp-price-info-extension-interface' }),
)

export type MsrpDataProductRenderMsrpPriceInfoExtensionInterface = v.InferOutput<
  typeof MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema
>

export const MsrpDataProductRenderMsrpPriceInfoInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      explanation_message: v.string(),
      extension_attributes: v.optional(MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema),
      is_applicable: v.string(),
      is_shown_price_on_gesture: v.string(),
      msrp_message: v.string(),
      msrp_price: v.string(),
    }),
    v.description('Price interface.'),
  ),
  v.metadata({ ref: 'msrp-data-product-render-msrp-price-info-interface' }),
)

export type MsrpDataProductRenderMsrpPriceInfoInterface = v.InferOutput<
  typeof MsrpDataProductRenderMsrpPriceInfoInterfaceSchema
>

export const WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Weee\\Api\\Data\\ProductRender\\WeeeAdjustmentAttributeInterface',
    ),
  ),
  v.metadata({ ref: 'weee-data-product-render-weee-adjustment-attribute-extension-interface' }),
)

export type WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterface = v.InferOutput<
  typeof WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema
>

export const WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'weee-data-product-render-weee-adjustment-attribute-interface' }),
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
    ),
    v.metadata({ ref: 'catalog-data-product-render-price-info-interface' }),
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
    ),
    v.metadata({ ref: 'catalog-data-product-render-price-info-extension-interface' }),
  )

export type CatalogDataProductRenderPriceInfoExtensionInterface = v.InferOutput<
  typeof CatalogDataProductRenderPriceInfoExtensionInterfaceSchema
>

export const CatalogDataProductRenderInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      add_to_cart_button: CatalogDataProductRenderButtonInterfaceSchema,
      add_to_compare_button: CatalogDataProductRenderButtonInterfaceSchema,
      currency_code: v.pipe(
        v.string(),
        v.description('Current or desired currency code to product'),
      ),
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
  ),
  v.metadata({ ref: 'catalog-data-product-render-interface' }),
)

export type CatalogDataProductRenderInterface = v.InferOutput<
  typeof CatalogDataProductRenderInterfaceSchema
>

export const CatalogDataProductRenderSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(
        v.array(CatalogDataProductRenderInterfaceSchema),
        v.description('List of products rendered information'),
      ),
    }),
    v.description('Dto that holds render information about products'),
  ),
  v.metadata({ ref: 'catalog-data-product-render-search-results-interface' }),
)

export type CatalogDataProductRenderSearchResultsInterface = v.InferOutput<
  typeof CatalogDataProductRenderSearchResultsInterfaceSchema
>

export const CatalogDataProductSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(CatalogDataProductInterfaceSchema), v.description('Attributes list.')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'catalog-data-product-search-results-interface' }),
)

export type CatalogDataProductSearchResultsInterface = v.InferOutput<
  typeof CatalogDataProductSearchResultsInterfaceSchema
>

export const CatalogDataProductTypeExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTypeInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-product-type-extension-interface' }),
)

export type CatalogDataProductTypeExtensionInterface = v.InferOutput<
  typeof CatalogDataProductTypeExtensionInterfaceSchema
>

export const CatalogDataProductTypeInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(CatalogDataProductTypeExtensionInterfaceSchema),
      label: v.pipe(v.string(), v.description('Product type label')),
      name: v.pipe(v.string(), v.description('Product type code')),
    }),
    v.description('Product type details'),
  ),
  v.metadata({ ref: 'catalog-data-product-type-interface' }),
)

export type CatalogDataProductTypeInterface = v.InferOutput<
  typeof CatalogDataProductTypeInterfaceSchema
>

export const CatalogDataProductWebsiteLinkInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      sku: v.string(),
      website_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Website ids')),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'catalog-data-product-website-link-interface' }),
)

export type CatalogDataProductWebsiteLinkInterface = v.InferOutput<
  typeof CatalogDataProductWebsiteLinkInterfaceSchema
>

export const CatalogDataSpecialPriceExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\SpecialPriceInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-special-price-extension-interface' }),
)

export type CatalogDataSpecialPriceExtensionInterface = v.InferOutput<
  typeof CatalogDataSpecialPriceExtensionInterfaceSchema
>

export const CatalogDataSpecialPriceInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-data-special-price-interface' }),
)

export type CatalogDataSpecialPriceInterface = v.InferOutput<
  typeof CatalogDataSpecialPriceInterfaceSchema
>

export const CatalogDataTierPriceExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\TierPriceInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-data-tier-price-extension-interface' }),
)

export type CatalogDataTierPriceExtensionInterface = v.InferOutput<
  typeof CatalogDataTierPriceExtensionInterfaceSchema
>

export const CatalogDataTierPriceInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-data-tier-price-interface' }),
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
    v.pipe(
      v.object({
        criteria_list: v.pipe(
          v.array(v.lazy(() => FrameworkCriteriaInterfaceSchema)),
          v.description('Criteria objects added to current Composite Criteria'),
        ),
        filters: v.pipe(v.array(v.string()), v.description('List of filters')),
        limit: v.pipe(v.array(v.string()), v.description('Limit')),
        mapper_interface_name: v.pipe(
          v.string(),
          v.description('Associated Mapper Interface name'),
        ),
        orders: v.pipe(v.array(v.string()), v.description('Ordering criteria')),
      }),
      v.description('Interface CriteriaInterface'),
    ),
    v.metadata({ ref: 'framework-criteria-interface' }),
  )

export type FrameworkCriteriaInterface = v.InferOutput<typeof FrameworkCriteriaInterfaceSchema>

export const CatalogInventoryStockItemCriteriaInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'catalog-inventory-stock-item-criteria-interface' }),
)

export type CatalogInventoryStockItemCriteriaInterface = v.InferOutput<
  typeof CatalogInventoryStockItemCriteriaInterfaceSchema
>

export const CatalogInventoryDataStockItemCollectionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(CatalogInventoryDataStockItemInterfaceSchema), v.description('Items')),
      search_criteria: CatalogInventoryStockItemCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface StockItemCollectionInterface'),
  ),
  v.metadata({ ref: 'catalog-inventory-data-stock-item-collection-interface' }),
)

export type CatalogInventoryDataStockItemCollectionInterface = v.InferOutput<
  typeof CatalogInventoryDataStockItemCollectionInterfaceSchema
>

export const CatalogInventoryDataStockStatusExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockStatusInterface',
    ),
  ),
  v.metadata({ ref: 'catalog-inventory-data-stock-status-extension-interface' }),
)

export type CatalogInventoryDataStockStatusExtensionInterface = v.InferOutput<
  typeof CatalogInventoryDataStockStatusExtensionInterfaceSchema
>

export const CatalogInventoryDataStockStatusInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(CatalogInventoryDataStockStatusExtensionInterfaceSchema),
      product_id: v.pipe(v.number(), v.integer()),
      qty: v.pipe(v.number(), v.integer()),
      stock_id: v.pipe(v.number(), v.integer()),
      stock_item: CatalogInventoryDataStockItemInterfaceSchema,
      stock_status: v.pipe(v.number(), v.integer()),
    }),
    v.description('Interface StockStatusInterface'),
  ),
  v.metadata({ ref: 'catalog-inventory-data-stock-status-interface' }),
)

export type CatalogInventoryDataStockStatusInterface = v.InferOutput<
  typeof CatalogInventoryDataStockStatusInterfaceSchema
>

export const CheckoutAgreementsDataAgreementExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\CheckoutAgreements\\Api\\Data\\AgreementInterface',
    ),
  ),
  v.metadata({ ref: 'checkout-agreements-data-agreement-extension-interface' }),
)

export type CheckoutAgreementsDataAgreementExtensionInterface = v.InferOutput<
  typeof CheckoutAgreementsDataAgreementExtensionInterfaceSchema
>

export const CheckoutAgreementsDataAgreementInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'checkout-agreements-data-agreement-interface' }),
)

export type CheckoutAgreementsDataAgreementInterface = v.InferOutput<
  typeof CheckoutAgreementsDataAgreementInterfaceSchema
>

export const CheckoutDataPaymentDetailsExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\PaymentDetailsInterface',
    ),
  ),
  v.metadata({ ref: 'checkout-data-payment-details-extension-interface' }),
)

export type CheckoutDataPaymentDetailsExtensionInterface = v.InferOutput<
  typeof CheckoutDataPaymentDetailsExtensionInterfaceSchema
>

export const QuoteDataPaymentMethodInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(v.string(), v.description('Payment method code')),
      title: v.pipe(v.string(), v.description('Payment method title')),
    }),
    v.description('Interface PaymentMethodInterface'),
  ),
  v.metadata({ ref: 'quote-data-payment-method-interface' }),
)

export type QuoteDataPaymentMethodInterface = v.InferOutput<
  typeof QuoteDataPaymentMethodInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema = v.pipe(
  v.pipe(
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
      base_to_quote_rate: v.pipe(
        v.number(),
        v.description('Base currency to quote currency rate.'),
      ),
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
      negotiated_price_value: v.pipe(
        v.number(),
        v.description('Negotiable price value for quote.'),
      ),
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
  ),
  v.metadata({ ref: 'negotiable-quote-data-negotiable-quote-totals-interface' }),
)

export type NegotiableQuoteDataNegotiableQuoteTotalsInterface = v.InferOutput<
  typeof NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema
>

export const QuoteDataTotalsExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'quote-data-totals-extension-interface' }),
)

export type QuoteDataTotalsExtensionInterface = v.InferOutput<
  typeof QuoteDataTotalsExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemTotalsInterface',
    ),
  ),
  v.metadata({ ref: 'negotiable-quote-data-negotiable-quote-item-totals-extension-interface' }),
)

export type NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterface = v.InferOutput<
  typeof NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'negotiable-quote-data-negotiable-quote-item-totals-interface' }),
)

export type NegotiableQuoteDataNegotiableQuoteItemTotalsInterface = v.InferOutput<
  typeof NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema
>

export const QuoteDataTotalsItemExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        negotiable_quote_item_totals: NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema,
      }),
    ),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsItemInterface',
    ),
  ),
  v.metadata({ ref: 'quote-data-totals-item-extension-interface' }),
)

export type QuoteDataTotalsItemExtensionInterface = v.InferOutput<
  typeof QuoteDataTotalsItemExtensionInterfaceSchema
>

export const QuoteDataTotalsItemInterfaceSchema = v.pipe(
  v.pipe(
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
        v.pipe(
          v.number(),
          v.description('Price including tax in quote currency. Otherwise, null.'),
        ),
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
      weee_tax_applied: v.pipe(
        v.string(),
        v.description('Item weee tax applied in quote currency.'),
      ),
      weee_tax_applied_amount: v.pipe(
        v.number(),
        v.description('Item weee tax applied amount in quote currency.'),
      ),
    }),
    v.description('Interface TotalsItemInterface'),
  ),
  v.metadata({ ref: 'quote-data-totals-item-interface' }),
)

export type QuoteDataTotalsItemInterface = v.InferOutput<typeof QuoteDataTotalsItemInterfaceSchema>

export const TaxDataGrandTotalRatesInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      percent: v.pipe(v.string(), v.description('Tax percentage value')),
      title: v.pipe(v.string(), v.description('Rate title')),
    }),
    v.description('Interface GrandTotalRatesInterface'),
  ),
  v.metadata({ ref: 'tax-data-grand-total-rates-interface' }),
)

export type TaxDataGrandTotalRatesInterface = v.InferOutput<
  typeof TaxDataGrandTotalRatesInterfaceSchema
>

export const TaxDataGrandTotalDetailsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      amount: v.pipe(v.number(), v.description('Tax amount value')),
      group_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Group identifier')),
      rates: v.pipe(
        v.array(TaxDataGrandTotalRatesInterfaceSchema),
        v.description('Tax rates info'),
      ),
    }),
    v.description('Interface GrandTotalDetailsInterface'),
  ),
  v.metadata({ ref: 'tax-data-grand-total-details-interface' }),
)

export type TaxDataGrandTotalDetailsInterface = v.InferOutput<
  typeof TaxDataGrandTotalDetailsInterfaceSchema
>

export const QuoteDataTotalSegmentExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'quote-data-total-segment-extension-interface' }),
)

export type QuoteDataTotalSegmentExtensionInterface = v.InferOutput<
  typeof QuoteDataTotalSegmentExtensionInterfaceSchema
>

export const QuoteDataTotalSegmentInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      area: v.optional(v.pipe(v.string(), v.description('Display area code.'))),
      code: v.pipe(v.string(), v.description('Code')),
      extension_attributes: v.optional(QuoteDataTotalSegmentExtensionInterfaceSchema),
      title: v.optional(v.pipe(v.string(), v.description('Total title'))),
      value: v.pipe(v.number(), v.description('Total value')),
    }),
    v.description('Interface TotalsInterface'),
  ),
  v.metadata({ ref: 'quote-data-total-segment-interface' }),
)

export type QuoteDataTotalSegmentInterface = v.InferOutput<
  typeof QuoteDataTotalSegmentInterfaceSchema
>

export const QuoteDataTotalsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      base_currency_code: v.optional(v.pipe(v.string(), v.description('Base currency code'))),
      base_discount_amount: v.optional(
        v.pipe(v.number(), v.description('Discount amount in base currency')),
      ),
      base_grand_total: v.optional(
        v.pipe(v.number(), v.description('Grand total in base currency')),
      ),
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
  ),
  v.metadata({ ref: 'quote-data-totals-interface' }),
)

export type QuoteDataTotalsInterface = v.InferOutput<typeof QuoteDataTotalsInterfaceSchema>

export const CheckoutDataPaymentDetailsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(CheckoutDataPaymentDetailsExtensionInterfaceSchema),
      payment_methods: v.array(QuoteDataPaymentMethodInterfaceSchema),
      totals: QuoteDataTotalsInterfaceSchema,
    }),
    v.description('Interface PaymentDetailsInterface'),
  ),
  v.metadata({ ref: 'checkout-data-payment-details-interface' }),
)

export type CheckoutDataPaymentDetailsInterface = v.InferOutput<
  typeof CheckoutDataPaymentDetailsInterfaceSchema
>

export const CheckoutDataShippingInformationExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\ShippingInformationInterface',
    ),
  ),
  v.metadata({ ref: 'checkout-data-shipping-information-extension-interface' }),
)

export type CheckoutDataShippingInformationExtensionInterface = v.InferOutput<
  typeof CheckoutDataShippingInformationExtensionInterfaceSchema
>

export const QuoteDataAddressExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        checkout_fields: v.array(FrameworkAttributeInterfaceSchema),
        gift_registry_id: v.pipe(v.number(), v.integer()),
      }),
    ),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\AddressInterface',
    ),
  ),
  v.metadata({ ref: 'quote-data-address-extension-interface' }),
)

export type QuoteDataAddressExtensionInterface = v.InferOutput<
  typeof QuoteDataAddressExtensionInterfaceSchema
>

export const QuoteDataAddressInterfaceSchema = v.pipe(
  v.pipe(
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
      customer_id: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer id')),
      ),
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
  ),
  v.metadata({ ref: 'quote-data-address-interface' }),
)

export type QuoteDataAddressInterface = v.InferOutput<typeof QuoteDataAddressInterfaceSchema>

export const CheckoutDataShippingInformationInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'checkout-data-shipping-information-interface' }),
)

export type CheckoutDataShippingInformationInterface = v.InferOutput<
  typeof CheckoutDataShippingInformationInterfaceSchema
>

export const CheckoutDataTotalsInformationExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\TotalsInformationInterface',
    ),
  ),
  v.metadata({ ref: 'checkout-data-totals-information-extension-interface' }),
)

export type CheckoutDataTotalsInformationExtensionInterface = v.InferOutput<
  typeof CheckoutDataTotalsInformationExtensionInterfaceSchema
>

export const CheckoutDataTotalsInformationInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'checkout-data-totals-information-interface' }),
)

export type CheckoutDataTotalsInformationInterface = v.InferOutput<
  typeof CheckoutDataTotalsInformationInterfaceSchema
>

export const CmsDataBlockInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'cms-data-block-interface' }),
)

export type CmsDataBlockInterface = v.InferOutput<typeof CmsDataBlockInterfaceSchema>

export const CmsDataBlockSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(CmsDataBlockInterfaceSchema), v.description('Blocks list.')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface for cms block search results.'),
  ),
  v.metadata({ ref: 'cms-data-block-search-results-interface' }),
)

export type CmsDataBlockSearchResultsInterface = v.InferOutput<
  typeof CmsDataBlockSearchResultsInterfaceSchema
>

export const CmsDataPageInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'cms-data-page-interface' }),
)

export type CmsDataPageInterface = v.InferOutput<typeof CmsDataPageInterfaceSchema>

export const CmsDataPageSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(CmsDataPageInterfaceSchema), v.description('Pages list.')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface for cms page search results.'),
  ),
  v.metadata({ ref: 'cms-data-page-search-results-interface' }),
)

export type CmsDataPageSearchResultsInterface = v.InferOutput<
  typeof CmsDataPageSearchResultsInterfaceSchema
>

export const CompanyCreditDataCreditBalanceOptionsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      currency_base: v.pipe(v.string(), v.description('Currency base.')),
      currency_display: v.pipe(v.string(), v.description('Currency display.')),
      order_increment: v.pipe(v.string(), v.description('Order increment.')),
      purchase_order: v.pipe(v.string(), v.description('Purchase order number.')),
    }),
    v.description('Credit balance data transfer object interface.'),
  ),
  v.metadata({ ref: 'company-credit-data-credit-balance-options-interface' }),
)

export type CompanyCreditDataCreditBalanceOptionsInterface = v.InferOutput<
  typeof CompanyCreditDataCreditBalanceOptionsInterfaceSchema
>

export const CompanyCreditDataCreditDataInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'company-credit-data-credit-data-interface' }),
)

export type CompanyCreditDataCreditDataInterface = v.InferOutput<
  typeof CompanyCreditDataCreditDataInterfaceSchema
>

export const CompanyCreditDataCreditLimitExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\CompanyCredit\\Api\\Data\\CreditLimitInterface',
    ),
  ),
  v.metadata({ ref: 'company-credit-data-credit-limit-extension-interface' }),
)

export type CompanyCreditDataCreditLimitExtensionInterface = v.InferOutput<
  typeof CompanyCreditDataCreditLimitExtensionInterfaceSchema
>

export const CompanyCreditDataCreditLimitInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'company-credit-data-credit-limit-interface' }),
)

export type CompanyCreditDataCreditLimitInterface = v.InferOutput<
  typeof CompanyCreditDataCreditLimitInterfaceSchema
>

export const CompanyCreditDataCreditLimitSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(
        v.array(CompanyCreditDataCreditDataInterfaceSchema),
        v.description('Credit Limit list.'),
      ),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface for Credit Limit search results.'),
  ),
  v.metadata({ ref: 'company-credit-data-credit-limit-search-results-interface' }),
)

export type CompanyCreditDataCreditLimitSearchResultsInterface = v.InferOutput<
  typeof CompanyCreditDataCreditLimitSearchResultsInterfaceSchema
>

export const CompanyCreditDataHistoryDataInterfaceSchema = v.pipe(
  v.pipe(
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
      type: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Type of operation.')),
      ),
      user_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('User Id.'))),
      user_type: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('User type: integration, admin, customer.'),
        ),
      ),
    }),
    v.description('History data transfer object interface.'),
  ),
  v.metadata({ ref: 'company-credit-data-history-data-interface' }),
)

export type CompanyCreditDataHistoryDataInterface = v.InferOutput<
  typeof CompanyCreditDataHistoryDataInterfaceSchema
>

export const CompanyCreditDataHistorySearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(
        v.array(CompanyCreditDataHistoryDataInterfaceSchema),
        v.description('History list.'),
      ),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface for History search results.'),
  ),
  v.metadata({ ref: 'company-credit-data-history-search-results-interface' }),
)

export type CompanyCreditDataHistorySearchResultsInterface = v.InferOutput<
  typeof CompanyCreditDataHistorySearchResultsInterfaceSchema
>

export const CompanyDataCompanyCustomerExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyCustomerInterface',
    ),
  ),
  v.metadata({ ref: 'company-data-company-customer-extension-interface' }),
)

export type CompanyDataCompanyCustomerExtensionInterface = v.InferOutput<
  typeof CompanyDataCompanyCustomerExtensionInterfaceSchema
>

export const CompanyDataCompanyCustomerInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'company-data-company-customer-interface' }),
)

export type CompanyDataCompanyCustomerInterface = v.InferOutput<
  typeof CompanyDataCompanyCustomerInterfaceSchema
>

export const NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CompanyQuoteConfigInterface',
    ),
  ),
  v.metadata({ ref: 'negotiable-quote-data-company-quote-config-extension-interface' }),
)

export type NegotiableQuoteDataCompanyQuoteConfigExtensionInterface = v.InferOutput<
  typeof NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema
>

export const NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      company_id: v.optional(v.pipe(v.string(), v.description('Company id'))),
      extension_attributes: v.optional(
        NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema,
      ),
      is_quote_enabled: v.pipe(v.boolean(), v.description('Quote enabled for company')),
    }),
    v.description('Interface CompanyQuoteConfigInterface'),
  ),
  v.metadata({ ref: 'negotiable-quote-data-company-quote-config-interface' }),
)

export type NegotiableQuoteDataCompanyQuoteConfigInterface = v.InferOutput<
  typeof NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema
>

export const CompanyDataCompanyExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'company-data-company-extension-interface' }),
)

export type CompanyDataCompanyExtensionInterface = v.InferOutput<
  typeof CompanyDataCompanyExtensionInterfaceSchema
>

export const CompanyDataCompanyInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      city: v.optional(v.pipe(v.string(), v.description('City.'))),
      comment: v.optional(v.pipe(v.string(), v.description('Comment.'))),
      company_email: v.optional(v.pipe(v.string(), v.description('Company email.'))),
      company_name: v.optional(v.pipe(v.string(), v.description('Company name.'))),
      country_id: v.optional(v.pipe(v.string(), v.description('Country.'))),
      customer_group_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Customer Group Id.'),
      ),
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
  ),
  v.metadata({ ref: 'company-data-company-interface' }),
)

export type CompanyDataCompanyInterface = v.InferOutput<typeof CompanyDataCompanyInterfaceSchema>

export const CompanyDataCompanyOrderExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyOrderInterface',
    ),
  ),
  v.metadata({ ref: 'company-data-company-order-extension-interface' }),
)

export type CompanyDataCompanyOrderExtensionInterface = v.InferOutput<
  typeof CompanyDataCompanyOrderExtensionInterfaceSchema
>

export const CompanyDataCompanyOrderInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'company-data-company-order-interface' }),
)

export type CompanyDataCompanyOrderInterface = v.InferOutput<
  typeof CompanyDataCompanyOrderInterfaceSchema
>

export const CompanyDataCompanySearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(CompanyDataCompanyInterfaceSchema), v.description('Companies list')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface for company search results'),
  ),
  v.metadata({ ref: 'company-data-company-search-results-interface' }),
)

export type CompanyDataCompanySearchResultsInterface = v.InferOutput<
  typeof CompanyDataCompanySearchResultsInterfaceSchema
>

export const CompanyDataHierarchyExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\HierarchyInterface',
    ),
  ),
  v.metadata({ ref: 'company-data-hierarchy-extension-interface' }),
)

export type CompanyDataHierarchyExtensionInterface = v.InferOutput<
  typeof CompanyDataHierarchyExtensionInterfaceSchema
>

export const CompanyDataHierarchyInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'company-data-hierarchy-interface' }),
)

export type CompanyDataHierarchyInterface = v.InferOutput<
  typeof CompanyDataHierarchyInterfaceSchema
>

export const CompanyDataPermissionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Id.'))),
      permission: v.pipe(v.string(), v.description('Permission.')),
      resource_id: v.pipe(v.string(), v.description('Resource id.')),
      role_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Role id.'))),
    }),
    v.description('Permission interface.'),
  ),
  v.metadata({ ref: 'company-data-permission-interface' }),
)

export type CompanyDataPermissionInterface = v.InferOutput<
  typeof CompanyDataPermissionInterfaceSchema
>

export const CompanyDataRoleExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\RoleInterface'),
  ),
  v.metadata({ ref: 'company-data-role-extension-interface' }),
)

export type CompanyDataRoleExtensionInterface = v.InferOutput<
  typeof CompanyDataRoleExtensionInterfaceSchema
>

export const CompanyDataRoleInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'company-data-role-interface' }),
)

export type CompanyDataRoleInterface = v.InferOutput<typeof CompanyDataRoleInterfaceSchema>

export const CompanyDataRoleSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(CompanyDataRoleInterfaceSchema), v.description('Roles list.')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface for role search results.'),
  ),
  v.metadata({ ref: 'company-data-role-search-results-interface' }),
)

export type CompanyDataRoleSearchResultsInterface = v.InferOutput<
  typeof CompanyDataRoleSearchResultsInterfaceSchema
>

export const CompanyDataTeamExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\TeamInterface'),
  ),
  v.metadata({ ref: 'company-data-team-extension-interface' }),
)

export type CompanyDataTeamExtensionInterface = v.InferOutput<
  typeof CompanyDataTeamExtensionInterfaceSchema
>

export const CompanyDataTeamInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'company-data-team-interface' }),
)

export type CompanyDataTeamInterface = v.InferOutput<typeof CompanyDataTeamInterfaceSchema>

export const CompanyDataTeamSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(CompanyDataTeamInterfaceSchema), v.description('Teams list')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface for company team search results'),
  ),
  v.metadata({ ref: 'company-data-team-search-results-interface' }),
)

export type CompanyDataTeamSearchResultsInterface = v.InferOutput<
  typeof CompanyDataTeamSearchResultsInterfaceSchema
>

export const CustomerDataAddressExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\AddressInterface',
    ),
  ),
  v.metadata({ ref: 'customer-data-address-extension-interface' }),
)

export type CustomerDataAddressExtensionInterface = v.InferOutput<
  typeof CustomerDataAddressExtensionInterfaceSchema
>

export const CustomerDataRegionExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\RegionInterface',
    ),
  ),
  v.metadata({ ref: 'customer-data-region-extension-interface' }),
)

export type CustomerDataRegionExtensionInterface = v.InferOutput<
  typeof CustomerDataRegionExtensionInterfaceSchema
>

export const CustomerDataRegionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(CustomerDataRegionExtensionInterfaceSchema),
      region: v.pipe(v.string(), v.description('Region')),
      region_code: v.pipe(v.string(), v.description('Region code')),
      region_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Region id')),
    }),
    v.description('Customer address region interface.'),
  ),
  v.metadata({ ref: 'customer-data-region-interface' }),
)

export type CustomerDataRegionInterface = v.InferOutput<typeof CustomerDataRegionInterfaceSchema>

export const CustomerDataAddressInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'customer-data-address-interface' }),
)

export type CustomerDataAddressInterface = v.InferOutput<typeof CustomerDataAddressInterfaceSchema>

type CustomerDataOptionInterfaceType = {
  label: string
  options?: CustomerDataOptionInterfaceType[] | undefined
  value?: string | undefined
}

export const CustomerDataOptionInterfaceSchema: v.GenericSchema<CustomerDataOptionInterfaceType> =
  v.pipe(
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
    ),
    v.metadata({ ref: 'customer-data-option-interface' }),
  )

export type CustomerDataOptionInterface = v.InferOutput<typeof CustomerDataOptionInterfaceSchema>

export const CustomerDataValidationRuleInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('Validation rule name')),
      value: v.pipe(v.string(), v.description('Validation rule value')),
    }),
    v.description('Validation rule interface.'),
  ),
  v.metadata({ ref: 'customer-data-validation-rule-interface' }),
)

export type CustomerDataValidationRuleInterface = v.InferOutput<
  typeof CustomerDataValidationRuleInterfaceSchema
>

export const CustomerDataAttributeMetadataInterfaceSchema = v.pipe(
  v.pipe(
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
      is_used_in_grid: v.optional(
        v.pipe(v.boolean(), v.description('It is used in customer grid')),
      ),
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
  ),
  v.metadata({ ref: 'customer-data-attribute-metadata-interface' }),
)

export type CustomerDataAttributeMetadataInterface = v.InferOutput<
  typeof CustomerDataAttributeMetadataInterfaceSchema
>

export const CustomerDataCustomerExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'customer-data-customer-extension-interface' }),
)

export type CustomerDataCustomerExtensionInterface = v.InferOutput<
  typeof CustomerDataCustomerExtensionInterfaceSchema
>

export const CustomerDataCustomerInterfaceSchema = v.pipe(
  v.pipe(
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
      default_shipping: v.optional(
        v.pipe(v.string(), v.description('Default shipping address id')),
      ),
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
  ),
  v.metadata({ ref: 'customer-data-customer-interface' }),
)

export type CustomerDataCustomerInterface = v.InferOutput<
  typeof CustomerDataCustomerInterfaceSchema
>

export const CustomerDataCustomerSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(CustomerDataCustomerInterfaceSchema), v.description('Customers list.')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface for customer search results.'),
  ),
  v.metadata({ ref: 'customer-data-customer-search-results-interface' }),
)

export type CustomerDataCustomerSearchResultsInterface = v.InferOutput<
  typeof CustomerDataCustomerSearchResultsInterfaceSchema
>

export const CustomerDataGroupExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\GroupInterface',
    ),
  ),
  v.metadata({ ref: 'customer-data-group-extension-interface' }),
)

export type CustomerDataGroupExtensionInterface = v.InferOutput<
  typeof CustomerDataGroupExtensionInterfaceSchema
>

export const CustomerDataGroupInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(v.string(), v.description('Code')),
      extension_attributes: v.optional(CustomerDataGroupExtensionInterfaceSchema),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Id'))),
      tax_class_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tax class id')),
      tax_class_name: v.optional(v.pipe(v.string(), v.description('Tax class name'))),
    }),
    v.description('Customer group interface.'),
  ),
  v.metadata({ ref: 'customer-data-group-interface' }),
)

export type CustomerDataGroupInterface = v.InferOutput<typeof CustomerDataGroupInterfaceSchema>

export const CustomerDataGroupSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(
        v.array(CustomerDataGroupInterfaceSchema),
        v.description('Customer groups list.'),
      ),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface for customer groups search results.'),
  ),
  v.metadata({ ref: 'customer-data-group-search-results-interface' }),
)

export type CustomerDataGroupSearchResultsInterface = v.InferOutput<
  typeof CustomerDataGroupSearchResultsInterfaceSchema
>

export const CustomerDataValidationResultsInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'customer-data-validation-results-interface' }),
)

export type CustomerDataValidationResultsInterface = v.InferOutput<
  typeof CustomerDataValidationResultsInterfaceSchema
>

export const DirectoryDataCountryInformationExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CountryInformationInterface',
    ),
  ),
  v.metadata({ ref: 'directory-data-country-information-extension-interface' }),
)

export type DirectoryDataCountryInformationExtensionInterface = v.InferOutput<
  typeof DirectoryDataCountryInformationExtensionInterfaceSchema
>

export const DirectoryDataRegionInformationExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\RegionInformationInterface',
    ),
  ),
  v.metadata({ ref: 'directory-data-region-information-extension-interface' }),
)

export type DirectoryDataRegionInformationExtensionInterface = v.InferOutput<
  typeof DirectoryDataRegionInformationExtensionInterfaceSchema
>

export const DirectoryDataRegionInformationInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(v.string(), v.description('Region code')),
      extension_attributes: v.optional(DirectoryDataRegionInformationExtensionInterfaceSchema),
      id: v.pipe(v.string(), v.description('Region id')),
      name: v.pipe(v.string(), v.description('Region name')),
    }),
    v.description('Region Information interface.'),
  ),
  v.metadata({ ref: 'directory-data-region-information-interface' }),
)

export type DirectoryDataRegionInformationInterface = v.InferOutput<
  typeof DirectoryDataRegionInformationInterfaceSchema
>

export const DirectoryDataCountryInformationInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'directory-data-country-information-interface' }),
)

export type DirectoryDataCountryInformationInterface = v.InferOutput<
  typeof DirectoryDataCountryInformationInterfaceSchema
>

export const DirectoryDataCurrencyInformationExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CurrencyInformationInterface',
    ),
  ),
  v.metadata({ ref: 'directory-data-currency-information-extension-interface' }),
)

export type DirectoryDataCurrencyInformationExtensionInterface = v.InferOutput<
  typeof DirectoryDataCurrencyInformationExtensionInterfaceSchema
>

export const DirectoryDataExchangeRateExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\ExchangeRateInterface',
    ),
  ),
  v.metadata({ ref: 'directory-data-exchange-rate-extension-interface' }),
)

export type DirectoryDataExchangeRateExtensionInterface = v.InferOutput<
  typeof DirectoryDataExchangeRateExtensionInterfaceSchema
>

export const DirectoryDataExchangeRateInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      currency_to: v.pipe(
        v.string(),
        v.description('The currency code associated with the exchange rate.'),
      ),
      extension_attributes: v.optional(DirectoryDataExchangeRateExtensionInterfaceSchema),
      rate: v.pipe(
        v.number(),
        v.description(
          "The exchange rate for the associated currency and the store's base currency.",
        ),
      ),
    }),
    v.description('Exchange Rate interface.'),
  ),
  v.metadata({ ref: 'directory-data-exchange-rate-interface' }),
)

export type DirectoryDataExchangeRateInterface = v.InferOutput<
  typeof DirectoryDataExchangeRateInterfaceSchema
>

export const DirectoryDataCurrencyInformationInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      available_currency_codes: v.pipe(
        v.array(v.string()),
        v.description('The list of allowed currency codes for the store.'),
      ),
      base_currency_code: v.pipe(
        v.string(),
        v.description('The base currency code for the store.'),
      ),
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
  ),
  v.metadata({ ref: 'directory-data-currency-information-interface' }),
)

export type DirectoryDataCurrencyInformationInterface = v.InferOutput<
  typeof DirectoryDataCurrencyInformationInterfaceSchema
>

export const EavDataAttributeGroupExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ attribute_group_code: v.string(), sort_order: v.string() })),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeGroupInterface',
    ),
  ),
  v.metadata({ ref: 'eav-data-attribute-group-extension-interface' }),
)

export type EavDataAttributeGroupExtensionInterface = v.InferOutput<
  typeof EavDataAttributeGroupExtensionInterfaceSchema
>

export const EavDataAttributeGroupInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attribute_group_id: v.pipe(v.string(), v.description('Id')),
        attribute_group_name: v.pipe(v.string(), v.description('Name')),
        attribute_set_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Attribute set id'),
        ),
        extension_attributes: EavDataAttributeGroupExtensionInterfaceSchema,
      }),
    ),
    v.description('Interface AttributeGroupInterface'),
  ),
  v.metadata({ ref: 'eav-data-attribute-group-interface' }),
)

export type EavDataAttributeGroupInterface = v.InferOutput<
  typeof EavDataAttributeGroupInterfaceSchema
>

export const EavDataAttributeGroupSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(
        v.array(EavDataAttributeGroupInterfaceSchema),
        v.description('Attribute sets list.'),
      ),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface AttributeGroupSearchResultsInterface'),
  ),
  v.metadata({ ref: 'eav-data-attribute-group-search-results-interface' }),
)

export type EavDataAttributeGroupSearchResultsInterface = v.InferOutput<
  typeof EavDataAttributeGroupSearchResultsInterfaceSchema
>

export const EavDataAttributeSetExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeSetInterface',
    ),
  ),
  v.metadata({ ref: 'eav-data-attribute-set-extension-interface' }),
)

export type EavDataAttributeSetExtensionInterface = v.InferOutput<
  typeof EavDataAttributeSetExtensionInterfaceSchema
>

export const EavDataAttributeSetInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'eav-data-attribute-set-interface' }),
)

export type EavDataAttributeSetInterface = v.InferOutput<typeof EavDataAttributeSetInterfaceSchema>

export const EavDataAttributeSetSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(
        v.array(EavDataAttributeSetInterfaceSchema),
        v.description('Attribute sets list.'),
      ),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface AttributeSetSearchResultsInterface'),
  ),
  v.metadata({ ref: 'eav-data-attribute-set-search-results-interface' }),
)

export type EavDataAttributeSetSearchResultsInterface = v.InferOutput<
  typeof EavDataAttributeSetSearchResultsInterfaceSchema
>

export const ErrorParametersItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fieldName: v.pipe(v.string(), v.description('Missing or invalid field name')),
        fieldValue: v.pipe(v.string(), v.description('Incorrect field value')),
        resources: v.pipe(v.string(), v.description('ACL resource')),
      }),
    ),
    v.description('Error parameters item'),
  ),
  v.metadata({ ref: 'error-parameters-item' }),
)

export type ErrorParametersItem = v.InferOutput<typeof ErrorParametersItemSchema>

export const ErrorParametersSchema = v.pipe(
  v.pipe(v.array(ErrorParametersItemSchema), v.description('Error parameters list')),
  v.metadata({ ref: 'error-parameters' }),
)

export type ErrorParameters = v.InferOutput<typeof ErrorParametersSchema>

export const ErrorErrorsItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        message: v.pipe(v.string(), v.description('Error message')),
        parameters: ErrorParametersSchema,
      }),
    ),
    v.description('Error details'),
  ),
  v.metadata({ ref: 'error-errors-item' }),
)

export type ErrorErrorsItem = v.InferOutput<typeof ErrorErrorsItemSchema>

export const ErrorErrorsSchema = v.pipe(
  v.pipe(v.array(ErrorErrorsItemSchema), v.description('Errors list')),
  v.metadata({ ref: 'error-errors' }),
)

export type ErrorErrors = v.InferOutput<typeof ErrorErrorsSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({
    code: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Error code'))),
    errors: v.optional(ErrorErrorsSchema),
    message: v.pipe(v.string(), v.description('Error message')),
    parameters: v.optional(ErrorParametersSchema),
    trace: v.optional(v.pipe(v.string(), v.description('Stack trace'))),
  }),
  v.metadata({ ref: 'error-response' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const FrameworkMetadataObjectInterfaceSchema = v.pipe(
  v.pipe(
    v.object({ attribute_code: v.pipe(v.string(), v.description('Code of the attribute.')) }),
    v.description('Provides metadata about an attribute.'),
  ),
  v.metadata({ ref: 'framework-metadata-object-interface' }),
)

export type FrameworkMetadataObjectInterface = v.InferOutput<
  typeof FrameworkMetadataObjectInterfaceSchema
>

export const FrameworkSearchAggregationValueInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      metrics: v.pipe(v.array(v.string()), v.description('Metrics')),
      value: v.pipe(v.string(), v.description('Aggregation')),
    }),
    v.description('Interface \\Magento\\Framework\\Api\\Search\\AggregationValueInterface'),
  ),
  v.metadata({ ref: 'framework-search-aggregation-value-interface' }),
)

export type FrameworkSearchAggregationValueInterface = v.InferOutput<
  typeof FrameworkSearchAggregationValueInterfaceSchema
>

export const FrameworkSearchBucketInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('Field name')),
      values: v.pipe(
        v.array(FrameworkSearchAggregationValueInterfaceSchema),
        v.description('Field values'),
      ),
    }),
    v.description('Facet Bucket'),
  ),
  v.metadata({ ref: 'framework-search-bucket-interface' }),
)

export type FrameworkSearchBucketInterface = v.InferOutput<
  typeof FrameworkSearchBucketInterfaceSchema
>

export const FrameworkSearchAggregationInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      bucket_names: v.pipe(v.array(v.string()), v.description('Document field names')),
      buckets: v.pipe(
        v.array(FrameworkSearchBucketInterfaceSchema),
        v.description('All Document fields'),
      ),
    }),
    v.description('Faceted data'),
  ),
  v.metadata({ ref: 'framework-search-aggregation-interface' }),
)

export type FrameworkSearchAggregationInterface = v.InferOutput<
  typeof FrameworkSearchAggregationInterfaceSchema
>

export const FrameworkSearchDocumentInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'framework-search-document-interface' }),
)

export type FrameworkSearchDocumentInterface = v.InferOutput<
  typeof FrameworkSearchDocumentInterfaceSchema
>

export const FrameworkSearchSearchCriteriaInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'framework-search-search-criteria-interface' }),
)

export type FrameworkSearchSearchCriteriaInterface = v.InferOutput<
  typeof FrameworkSearchSearchCriteriaInterfaceSchema
>

export const FrameworkSearchSearchResultInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      aggregations: FrameworkSearchAggregationInterfaceSchema,
      items: v.array(FrameworkSearchDocumentInterfaceSchema),
      search_criteria: FrameworkSearchSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface SearchResultInterface'),
  ),
  v.metadata({ ref: 'framework-search-search-result-interface' }),
)

export type FrameworkSearchSearchResultInterface = v.InferOutput<
  typeof FrameworkSearchSearchResultInterfaceSchema
>

export const GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\GiftCardAccount\\Api\\Data\\GiftCardAccountInterface',
    ),
  ),
  v.metadata({ ref: 'gift-card-account-data-gift-card-account-extension-interface' }),
)

export type GiftCardAccountDataGiftCardAccountExtensionInterface = v.InferOutput<
  typeof GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema
>

export const GiftCardAccountDataGiftCardAccountInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'gift-card-account-data-gift-card-account-interface' }),
)

export type GiftCardAccountDataGiftCardAccountInterface = v.InferOutput<
  typeof GiftCardAccountDataGiftCardAccountInterfaceSchema
>

export const GiftCardAccountDataGiftCardInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      amount: v.pipe(v.number(), v.description('Amount')),
      base_amount: v.pipe(v.number(), v.description('Base Amount')),
      code: v.pipe(v.string(), v.description('Code')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id')),
    }),
    v.description('Gift Card data'),
  ),
  v.metadata({ ref: 'gift-card-account-data-gift-card-interface' }),
)

export type GiftCardAccountDataGiftCardInterface = v.InferOutput<
  typeof GiftCardAccountDataGiftCardInterfaceSchema
>

export const GiftMessageDataMessageExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'gift-message-data-message-extension-interface' }),
)

export type GiftMessageDataMessageExtensionInterface = v.InferOutput<
  typeof GiftMessageDataMessageExtensionInterfaceSchema
>

export const GiftMessageDataMessageInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'gift-message-data-message-interface' }),
)

export type GiftMessageDataMessageInterface = v.InferOutput<
  typeof GiftMessageDataMessageInterfaceSchema
>

export const GiftWrappingDataWrappingExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\GiftWrapping\\Api\\Data\\WrappingInterface',
    ),
  ),
  v.metadata({ ref: 'gift-wrapping-data-wrapping-extension-interface' }),
)

export type GiftWrappingDataWrappingExtensionInterface = v.InferOutput<
  typeof GiftWrappingDataWrappingExtensionInterfaceSchema
>

export const GiftWrappingDataWrappingInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'gift-wrapping-data-wrapping-interface' }),
)

export type GiftWrappingDataWrappingInterface = v.InferOutput<
  typeof GiftWrappingDataWrappingInterfaceSchema
>

export const GiftWrappingDataWrappingSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(GiftWrappingDataWrappingInterfaceSchema), v.description('Items')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface WrappingSearchResultsInterface'),
  ),
  v.metadata({ ref: 'gift-wrapping-data-wrapping-search-results-interface' }),
)

export type GiftWrappingDataWrappingSearchResultsInterface = v.InferOutput<
  typeof GiftWrappingDataWrappingSearchResultsInterfaceSchema
>

export const NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\AttachmentContentInterface',
    ),
  ),
  v.metadata({ ref: 'negotiable-quote-data-attachment-content-extension-interface' }),
)

export type NegotiableQuoteDataAttachmentContentExtensionInterface = v.InferOutput<
  typeof NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema
>

export const NegotiableQuoteDataAttachmentContentInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      base64_encoded_data: v.pipe(
        v.string(),
        v.description('Media data (base64 encoded content).'),
      ),
      extension_attributes: v.optional(
        NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema,
      ),
      name: v.pipe(v.string(), v.description('File name.')),
      type: v.pipe(v.string(), v.description('MIME type.')),
    }),
    v.description('Attachment files content interface.'),
  ),
  v.metadata({ ref: 'negotiable-quote-data-attachment-content-interface' }),
)

export type NegotiableQuoteDataAttachmentContentInterface = v.InferOutput<
  typeof NegotiableQuoteDataAttachmentContentInterfaceSchema
>

export const NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentAttachmentInterface',
    ),
  ),
  v.metadata({ ref: 'negotiable-quote-data-comment-attachment-extension-interface' }),
)

export type NegotiableQuoteDataCommentAttachmentExtensionInterface = v.InferOutput<
  typeof NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema
>

export const NegotiableQuoteDataCommentAttachmentInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      attachment_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Attachment ID.')),
      comment_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Comment ID.')),
      extension_attributes: v.optional(
        NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema,
      ),
      file_name: v.pipe(v.string(), v.description('File name.')),
      file_path: v.pipe(v.string(), v.description('File path.')),
      file_type: v.pipe(v.string(), v.description('File type.')),
    }),
    v.description('Interface for quote comment attachment.'),
  ),
  v.metadata({ ref: 'negotiable-quote-data-comment-attachment-interface' }),
)

export type NegotiableQuoteDataCommentAttachmentInterface = v.InferOutput<
  typeof NegotiableQuoteDataCommentAttachmentInterfaceSchema
>

export const NegotiableQuoteDataCommentExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentInterface',
    ),
  ),
  v.metadata({ ref: 'negotiable-quote-data-comment-extension-interface' }),
)

export type NegotiableQuoteDataCommentExtensionInterface = v.InferOutput<
  typeof NegotiableQuoteDataCommentExtensionInterfaceSchema
>

export const NegotiableQuoteDataCommentInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'negotiable-quote-data-comment-interface' }),
)

export type NegotiableQuoteDataCommentInterface = v.InferOutput<
  typeof NegotiableQuoteDataCommentInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteInterface',
    ),
  ),
  v.metadata({ ref: 'negotiable-quote-data-negotiable-quote-extension-interface' }),
)

export type NegotiableQuoteDataNegotiableQuoteExtensionInterface = v.InferOutput<
  typeof NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'negotiable-quote-data-negotiable-quote-interface' }),
)

export type NegotiableQuoteDataNegotiableQuoteInterface = v.InferOutput<
  typeof NegotiableQuoteDataNegotiableQuoteInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemInterface',
    ),
  ),
  v.metadata({ ref: 'negotiable-quote-data-negotiable-quote-item-extension-interface' }),
)

export type NegotiableQuoteDataNegotiableQuoteItemExtensionInterface = v.InferOutput<
  typeof NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'negotiable-quote-data-negotiable-quote-item-interface' }),
)

export type NegotiableQuoteDataNegotiableQuoteItemInterface = v.InferOutput<
  typeof NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema
>

export const PaymentDataPaymentAdditionalInfoInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.pipe(v.string(), v.description('Object key')),
      value: v.pipe(v.string(), v.description('Object value')),
    }),
    v.description('Payment additional info interface.'),
  ),
  v.metadata({ ref: 'payment-data-payment-additional-info-interface' }),
)

export type PaymentDataPaymentAdditionalInfoInterface = v.InferOutput<
  typeof PaymentDataPaymentAdditionalInfoInterfaceSchema
>

export const QuoteDataShippingAssignmentExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingAssignmentInterface',
    ),
  ),
  v.metadata({ ref: 'quote-data-shipping-assignment-extension-interface' }),
)

export type QuoteDataShippingAssignmentExtensionInterface = v.InferOutput<
  typeof QuoteDataShippingAssignmentExtensionInterfaceSchema
>

export const QuoteDataCartItemExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ negotiable_quote_item: NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema }),
    ),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartItemInterface',
    ),
  ),
  v.metadata({ ref: 'quote-data-cart-item-extension-interface' }),
)

export type QuoteDataCartItemExtensionInterface = v.InferOutput<
  typeof QuoteDataCartItemExtensionInterfaceSchema
>

export const QuoteDataProductOptionExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'quote-data-product-option-extension-interface' }),
)

export type QuoteDataProductOptionExtensionInterface = v.InferOutput<
  typeof QuoteDataProductOptionExtensionInterfaceSchema
>

export const QuoteDataProductOptionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ extension_attributes: QuoteDataProductOptionExtensionInterfaceSchema })),
    v.description('Product option interface'),
  ),
  v.metadata({ ref: 'quote-data-product-option-interface' }),
)

export type QuoteDataProductOptionInterface = v.InferOutput<
  typeof QuoteDataProductOptionInterfaceSchema
>

export const QuoteDataCartItemInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'quote-data-cart-item-interface' }),
)

export type QuoteDataCartItemInterface = v.InferOutput<typeof QuoteDataCartItemInterfaceSchema>

export const QuoteDataShippingExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingInterface',
    ),
  ),
  v.metadata({ ref: 'quote-data-shipping-extension-interface' }),
)

export type QuoteDataShippingExtensionInterface = v.InferOutput<
  typeof QuoteDataShippingExtensionInterfaceSchema
>

export const QuoteDataShippingInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      address: QuoteDataAddressInterfaceSchema,
      extension_attributes: v.optional(QuoteDataShippingExtensionInterfaceSchema),
      method: v.pipe(v.string(), v.description('Shipping method')),
    }),
    v.description('Interface ShippingInterface'),
  ),
  v.metadata({ ref: 'quote-data-shipping-interface' }),
)

export type QuoteDataShippingInterface = v.InferOutput<typeof QuoteDataShippingInterfaceSchema>

export const QuoteDataShippingAssignmentInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(QuoteDataShippingAssignmentExtensionInterfaceSchema),
      items: v.array(QuoteDataCartItemInterfaceSchema),
      shipping: QuoteDataShippingInterfaceSchema,
    }),
    v.description('Interface ShippingAssignmentInterface'),
  ),
  v.metadata({ ref: 'quote-data-shipping-assignment-interface' }),
)

export type QuoteDataShippingAssignmentInterface = v.InferOutput<
  typeof QuoteDataShippingAssignmentInterfaceSchema
>

export const QuoteDataCartExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amazon_order_reference_id: v.string(),
        negotiable_quote: NegotiableQuoteDataNegotiableQuoteInterfaceSchema,
        shipping_assignments: v.array(QuoteDataShippingAssignmentInterfaceSchema),
      }),
    ),
    v.description('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartInterface'),
  ),
  v.metadata({ ref: 'quote-data-cart-extension-interface' }),
)

export type QuoteDataCartExtensionInterface = v.InferOutput<
  typeof QuoteDataCartExtensionInterfaceSchema
>

export const QuoteDataCurrencyExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CurrencyInterface',
    ),
  ),
  v.metadata({ ref: 'quote-data-currency-extension-interface' }),
)

export type QuoteDataCurrencyExtensionInterface = v.InferOutput<
  typeof QuoteDataCurrencyExtensionInterfaceSchema
>

export const QuoteDataCurrencyInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        base_currency_code: v.pipe(v.string(), v.description('Base currency code')),
        base_to_global_rate: v.pipe(
          v.number(),
          v.description('Base currency to global currency rate'),
        ),
        base_to_quote_rate: v.pipe(
          v.number(),
          v.description('Base currency to quote currency rate'),
        ),
        extension_attributes: QuoteDataCurrencyExtensionInterfaceSchema,
        global_currency_code: v.pipe(v.string(), v.description('Global currency code')),
        quote_currency_code: v.pipe(v.string(), v.description('Quote currency code')),
        store_currency_code: v.pipe(v.string(), v.description('Store currency code')),
        store_to_base_rate: v.pipe(
          v.number(),
          v.description('Store currency to base currency rate'),
        ),
        store_to_quote_rate: v.pipe(
          v.number(),
          v.description('Store currency to quote currency rate'),
        ),
      }),
    ),
    v.description('Interface CurrencyInterface'),
  ),
  v.metadata({ ref: 'quote-data-currency-interface' }),
)

export type QuoteDataCurrencyInterface = v.InferOutput<typeof QuoteDataCurrencyInterfaceSchema>

export const QuoteDataCartInterfaceSchema = v.pipe(
  v.pipe(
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
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Original order ID. Otherwise, null.'),
        ),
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
  ),
  v.metadata({ ref: 'quote-data-cart-interface' }),
)

export type QuoteDataCartInterface = v.InferOutput<typeof QuoteDataCartInterfaceSchema>

export const QuoteDataCartSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(QuoteDataCartInterfaceSchema), v.description('Carts list.')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface CartSearchResultsInterface'),
  ),
  v.metadata({ ref: 'quote-data-cart-search-results-interface' }),
)

export type QuoteDataCartSearchResultsInterface = v.InferOutput<
  typeof QuoteDataCartSearchResultsInterfaceSchema
>

export const QuoteDataPaymentExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ agreement_ids: v.array(v.string()) })),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\PaymentInterface',
    ),
  ),
  v.metadata({ ref: 'quote-data-payment-extension-interface' }),
)

export type QuoteDataPaymentExtensionInterface = v.InferOutput<
  typeof QuoteDataPaymentExtensionInterfaceSchema
>

export const QuoteDataPaymentInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      additional_data: v.optional(
        v.pipe(v.array(v.string()), v.description('Payment additional details')),
      ),
      extension_attributes: v.optional(QuoteDataPaymentExtensionInterfaceSchema),
      method: v.pipe(v.string(), v.description('Payment method code')),
      po_number: v.optional(v.pipe(v.string(), v.description('Purchase order number'))),
    }),
    v.description('Interface PaymentInterface'),
  ),
  v.metadata({ ref: 'quote-data-payment-interface' }),
)

export type QuoteDataPaymentInterface = v.InferOutput<typeof QuoteDataPaymentInterfaceSchema>

export const QuoteDataShippingMethodExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingMethodInterface',
    ),
  ),
  v.metadata({ ref: 'quote-data-shipping-method-extension-interface' }),
)

export type QuoteDataShippingMethodExtensionInterface = v.InferOutput<
  typeof QuoteDataShippingMethodExtensionInterfaceSchema
>

export const QuoteDataShippingMethodInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'quote-data-shipping-method-interface' }),
)

export type QuoteDataShippingMethodInterface = v.InferOutput<
  typeof QuoteDataShippingMethodInterfaceSchema
>

export const QuoteDataTotalsAdditionalDataExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ gift_messages: v.array(GiftMessageDataMessageInterfaceSchema) })),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsAdditionalDataInterface',
    ),
  ),
  v.metadata({ ref: 'quote-data-totals-additional-data-extension-interface' }),
)

export type QuoteDataTotalsAdditionalDataExtensionInterface = v.InferOutput<
  typeof QuoteDataTotalsAdditionalDataExtensionInterfaceSchema
>

export const QuoteDataTotalsAdditionalDataInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'quote-data-totals-additional-data-interface' }),
)

export type QuoteDataTotalsAdditionalDataInterface = v.InferOutput<
  typeof QuoteDataTotalsAdditionalDataInterfaceSchema
>

export const RequisitionListDataRequisitionListExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListInterface',
    ),
  ),
  v.metadata({ ref: 'requisition-list-data-requisition-list-extension-interface' }),
)

export type RequisitionListDataRequisitionListExtensionInterface = v.InferOutput<
  typeof RequisitionListDataRequisitionListExtensionInterfaceSchema
>

export const RequisitionListDataRequisitionListItemExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListItemInterface',
    ),
  ),
  v.metadata({ ref: 'requisition-list-data-requisition-list-item-extension-interface' }),
)

export type RequisitionListDataRequisitionListItemExtensionInterface = v.InferOutput<
  typeof RequisitionListDataRequisitionListItemExtensionInterfaceSchema
>

export const RequisitionListDataRequisitionListItemInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'requisition-list-data-requisition-list-item-interface' }),
)

export type RequisitionListDataRequisitionListItemInterface = v.InferOutput<
  typeof RequisitionListDataRequisitionListItemInterfaceSchema
>

export const RequisitionListDataRequisitionListInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'requisition-list-data-requisition-list-interface' }),
)

export type RequisitionListDataRequisitionListInterface = v.InferOutput<
  typeof RequisitionListDataRequisitionListInterfaceSchema
>

export const RmaDataCommentExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\CommentInterface'),
  ),
  v.metadata({ ref: 'rma-data-comment-extension-interface' }),
)

export type RmaDataCommentExtensionInterface = v.InferOutput<
  typeof RmaDataCommentExtensionInterfaceSchema
>

export const RmaDataCommentInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'rma-data-comment-interface' }),
)

export type RmaDataCommentInterface = v.InferOutput<typeof RmaDataCommentInterfaceSchema>

export const RmaDataCommentSearchResultInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(
        v.array(RmaDataCommentInterfaceSchema),
        v.description('Rma Status History list'),
      ),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface CommentSearchResultInterface'),
  ),
  v.metadata({ ref: 'rma-data-comment-search-result-interface' }),
)

export type RmaDataCommentSearchResultInterface = v.InferOutput<
  typeof RmaDataCommentSearchResultInterfaceSchema
>

export const RmaDataItemExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\ItemInterface'),
  ),
  v.metadata({ ref: 'rma-data-item-extension-interface' }),
)

export type RmaDataItemExtensionInterface = v.InferOutput<
  typeof RmaDataItemExtensionInterfaceSchema
>

export const RmaDataItemInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'rma-data-item-interface' }),
)

export type RmaDataItemInterface = v.InferOutput<typeof RmaDataItemInterfaceSchema>

export const RmaDataRmaExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\RmaInterface'),
  ),
  v.metadata({ ref: 'rma-data-rma-extension-interface' }),
)

export type RmaDataRmaExtensionInterface = v.InferOutput<typeof RmaDataRmaExtensionInterfaceSchema>

export const RmaDataTrackExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\TrackInterface'),
  ),
  v.metadata({ ref: 'rma-data-track-extension-interface' }),
)

export type RmaDataTrackExtensionInterface = v.InferOutput<
  typeof RmaDataTrackExtensionInterfaceSchema
>

export const RmaDataTrackInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      carrier_code: v.pipe(v.string(), v.description('Carrier code')),
      carrier_title: v.pipe(v.string(), v.description('Carrier title')),
      entity_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Entity id')),
      extension_attributes: v.optional(RmaDataTrackExtensionInterfaceSchema),
      rma_entity_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Rma entity id')),
      track_number: v.pipe(v.string(), v.description('Track number')),
    }),
    v.description('Interface TrackInterface'),
  ),
  v.metadata({ ref: 'rma-data-track-interface' }),
)

export type RmaDataTrackInterface = v.InferOutput<typeof RmaDataTrackInterfaceSchema>

export const RmaDataRmaInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'rma-data-rma-interface' }),
)

export type RmaDataRmaInterface = v.InferOutput<typeof RmaDataRmaInterfaceSchema>

export const RmaDataRmaSearchResultInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(RmaDataRmaInterfaceSchema), v.description('Rma list')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface RmaSearchResultInterface'),
  ),
  v.metadata({ ref: 'rma-data-rma-search-result-interface' }),
)

export type RmaDataRmaSearchResultInterface = v.InferOutput<
  typeof RmaDataRmaSearchResultInterfaceSchema
>

export const RmaDataTrackSearchResultInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(RmaDataTrackInterfaceSchema), v.description('Rma list')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface TrackSearchResultInterface'),
  ),
  v.metadata({ ref: 'rma-data-track-search-result-interface' }),
)

export type RmaDataTrackSearchResultInterface = v.InferOutput<
  typeof RmaDataTrackSearchResultInterfaceSchema
>

export const SalesDataCreditmemoCommentCreationExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentCreationInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-creditmemo-comment-creation-extension-interface' }),
)

export type SalesDataCreditmemoCommentCreationExtensionInterface = v.InferOutput<
  typeof SalesDataCreditmemoCommentCreationExtensionInterfaceSchema
>

export const SalesDataCreditmemoCommentCreationInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      comment: v.pipe(v.string(), v.description('Comment.')),
      extension_attributes: v.optional(SalesDataCreditmemoCommentCreationExtensionInterfaceSchema),
      is_visible_on_front: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Is-visible-on-storefront flag value.'),
      ),
    }),
    v.description('Interface CreditmemoCommentCreationInterface'),
  ),
  v.metadata({ ref: 'sales-data-creditmemo-comment-creation-interface' }),
)

export type SalesDataCreditmemoCommentCreationInterface = v.InferOutput<
  typeof SalesDataCreditmemoCommentCreationInterfaceSchema
>

export const SalesDataCreditmemoCommentExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-creditmemo-comment-extension-interface' }),
)

export type SalesDataCreditmemoCommentExtensionInterface = v.InferOutput<
  typeof SalesDataCreditmemoCommentExtensionInterfaceSchema
>

export const SalesDataCreditmemoCommentInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-creditmemo-comment-interface' }),
)

export type SalesDataCreditmemoCommentInterface = v.InferOutput<
  typeof SalesDataCreditmemoCommentInterfaceSchema
>

export const SalesDataCreditmemoCommentSearchResultInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-creditmemo-comment-search-result-interface' }),
)

export type SalesDataCreditmemoCommentSearchResultInterface = v.InferOutput<
  typeof SalesDataCreditmemoCommentSearchResultInterfaceSchema
>

export const SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ return_to_stock_items: v.array(v.pipe(v.number(), v.integer())) })),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCreationArgumentsInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-creditmemo-creation-arguments-extension-interface' }),
)

export type SalesDataCreditmemoCreationArgumentsExtensionInterface = v.InferOutput<
  typeof SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataCreditmemoCreationArgumentsInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adjustment_negative: v.pipe(v.number(), v.description('Credit memo negative adjustment.')),
        adjustment_positive: v.pipe(v.number(), v.description('Credit memo positive adjustment.')),
        extension_attributes: SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema,
        shipping_amount: v.pipe(v.number(), v.description('Credit memo shipping amount.')),
      }),
    ),
    v.description('Interface CreditmemoCreationArgumentsInterface'),
  ),
  v.metadata({ ref: 'sales-data-creditmemo-creation-arguments-interface' }),
)

export type SalesDataCreditmemoCreationArgumentsInterface = v.InferOutput<
  typeof SalesDataCreditmemoCreationArgumentsInterfaceSchema
>

export const SalesDataCreditmemoExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-creditmemo-extension-interface' }),
)

export type SalesDataCreditmemoExtensionInterface = v.InferOutput<
  typeof SalesDataCreditmemoExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-creditmemo-item-extension-interface' }),
)

export type SalesDataCreditmemoItemExtensionInterface = v.InferOutput<
  typeof SalesDataCreditmemoItemExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemInterfaceSchema = v.pipe(
  v.pipe(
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
      base_price_incl_tax: v.optional(
        v.pipe(v.number(), v.description('Base price including tax.')),
      ),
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
  ),
  v.metadata({ ref: 'sales-data-creditmemo-item-interface' }),
)

export type SalesDataCreditmemoItemInterface = v.InferOutput<
  typeof SalesDataCreditmemoItemInterfaceSchema
>

export const SalesDataCreditmemoInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      adjustment: v.optional(v.pipe(v.number(), v.description('Credit memo adjustment.'))),
      adjustment_negative: v.optional(
        v.pipe(v.number(), v.description('Credit memo negative adjustment.')),
      ),
      adjustment_positive: v.optional(
        v.pipe(v.number(), v.description('Credit memo positive adjustment.')),
      ),
      base_adjustment: v.optional(
        v.pipe(v.number(), v.description('Credit memo base adjustment.')),
      ),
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
      base_tax_amount: v.optional(
        v.pipe(v.number(), v.description('Credit memo base tax amount.')),
      ),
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
      created_at: v.optional(
        v.pipe(v.string(), v.description('Credit memo created-at timestamp.')),
      ),
      creditmemo_status: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Credit memo status.')),
      ),
      discount_amount: v.optional(
        v.pipe(v.number(), v.description('Credit memo discount amount.')),
      ),
      discount_description: v.optional(
        v.pipe(v.string(), v.description('Credit memo discount description.')),
      ),
      discount_tax_compensation_amount: v.optional(
        v.pipe(v.number(), v.description('Credit memo discount tax compensation amount.')),
      ),
      email_sent: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Credit memo email sent flag value.'),
        ),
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
      shipping_amount: v.optional(
        v.pipe(v.number(), v.description('Credit memo shipping amount.')),
      ),
      shipping_discount_tax_compensation_amount: v.optional(
        v.pipe(v.number(), v.description('Credit memo shipping discount tax compensation amount.')),
      ),
      shipping_incl_tax: v.optional(
        v.pipe(v.number(), v.description('Credit memo shipping including tax.')),
      ),
      shipping_tax_amount: v.optional(
        v.pipe(v.number(), v.description('Credit memo shipping tax amount.')),
      ),
      state: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Credit memo state.')),
      ),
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
      updated_at: v.optional(
        v.pipe(v.string(), v.description('Credit memo updated-at timestamp.')),
      ),
    }),
    v.description(
      'Credit memo interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
    ),
  ),
  v.metadata({ ref: 'sales-data-creditmemo-interface' }),
)

export type SalesDataCreditmemoInterface = v.InferOutput<typeof SalesDataCreditmemoInterfaceSchema>

export const SalesDataCreditmemoItemCreationExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemCreationInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-creditmemo-item-creation-extension-interface' }),
)

export type SalesDataCreditmemoItemCreationExtensionInterface = v.InferOutput<
  typeof SalesDataCreditmemoItemCreationExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemCreationInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(SalesDataCreditmemoItemCreationExtensionInterfaceSchema),
      order_item_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order item ID.')),
      qty: v.pipe(v.number(), v.description('Quantity.')),
    }),
    v.description('Interface CreditmemoItemCreationInterface'),
  ),
  v.metadata({ ref: 'sales-data-creditmemo-item-creation-interface' }),
)

export type SalesDataCreditmemoItemCreationInterface = v.InferOutput<
  typeof SalesDataCreditmemoItemCreationInterfaceSchema
>

export const SalesDataCreditmemoSearchResultInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-creditmemo-search-result-interface' }),
)

export type SalesDataCreditmemoSearchResultInterface = v.InferOutput<
  typeof SalesDataCreditmemoSearchResultInterfaceSchema
>

export const SalesDataInvoiceCommentCreationExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentCreationInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-invoice-comment-creation-extension-interface' }),
)

export type SalesDataInvoiceCommentCreationExtensionInterface = v.InferOutput<
  typeof SalesDataInvoiceCommentCreationExtensionInterfaceSchema
>

export const SalesDataInvoiceCommentCreationInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      comment: v.pipe(v.string(), v.description('Comment.')),
      extension_attributes: v.optional(SalesDataInvoiceCommentCreationExtensionInterfaceSchema),
      is_visible_on_front: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Is-visible-on-storefront flag value.'),
      ),
    }),
    v.description('Interface InvoiceCommentCreationInterface'),
  ),
  v.metadata({ ref: 'sales-data-invoice-comment-creation-interface' }),
)

export type SalesDataInvoiceCommentCreationInterface = v.InferOutput<
  typeof SalesDataInvoiceCommentCreationInterfaceSchema
>

export const SalesDataInvoiceCommentExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-invoice-comment-extension-interface' }),
)

export type SalesDataInvoiceCommentExtensionInterface = v.InferOutput<
  typeof SalesDataInvoiceCommentExtensionInterfaceSchema
>

export const SalesDataInvoiceCommentInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-invoice-comment-interface' }),
)

export type SalesDataInvoiceCommentInterface = v.InferOutput<
  typeof SalesDataInvoiceCommentInterfaceSchema
>

export const SalesDataInvoiceCommentSearchResultInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-invoice-comment-search-result-interface' }),
)

export type SalesDataInvoiceCommentSearchResultInterface = v.InferOutput<
  typeof SalesDataInvoiceCommentSearchResultInterfaceSchema
>

export const SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCreationArgumentsInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-invoice-creation-arguments-extension-interface' }),
)

export type SalesDataInvoiceCreationArgumentsExtensionInterface = v.InferOutput<
  typeof SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataInvoiceCreationArgumentsInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ extension_attributes: SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema }),
    ),
    v.description('Interface for creation arguments for Invoice.'),
  ),
  v.metadata({ ref: 'sales-data-invoice-creation-arguments-interface' }),
)

export type SalesDataInvoiceCreationArgumentsInterface = v.InferOutput<
  typeof SalesDataInvoiceCreationArgumentsInterfaceSchema
>

export const SalesDataOrderAddressExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ checkout_fields: v.array(FrameworkAttributeInterfaceSchema) })),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderAddressInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-order-address-extension-interface' }),
)

export type SalesDataOrderAddressExtensionInterface = v.InferOutput<
  typeof SalesDataOrderAddressExtensionInterfaceSchema
>

export const SalesDataOrderAddressInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      address_type: v.pipe(v.string(), v.description('Address type.')),
      city: v.pipe(v.string(), v.description('City.')),
      company: v.optional(v.pipe(v.string(), v.description('Company.'))),
      country_id: v.pipe(v.string(), v.description('Country ID.')),
      customer_address_id: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Country address ID.')),
      ),
      customer_id: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer ID.')),
      ),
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
  ),
  v.metadata({ ref: 'sales-data-order-address-interface' }),
)

export type SalesDataOrderAddressInterface = v.InferOutput<
  typeof SalesDataOrderAddressInterfaceSchema
>

export const TaxDataAppliedTaxRateExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\AppliedTaxRateInterface',
    ),
  ),
  v.metadata({ ref: 'tax-data-applied-tax-rate-extension-interface' }),
)

export type TaxDataAppliedTaxRateExtensionInterface = v.InferOutput<
  typeof TaxDataAppliedTaxRateExtensionInterfaceSchema
>

export const TaxDataAppliedTaxRateInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(v.string(), v.description('Code')),
        extension_attributes: TaxDataAppliedTaxRateExtensionInterfaceSchema,
        percent: v.pipe(v.number(), v.description('Tax Percent')),
        title: v.pipe(v.string(), v.description('Title')),
      }),
    ),
    v.description('Applied tax rate interface.'),
  ),
  v.metadata({ ref: 'tax-data-applied-tax-rate-interface' }),
)

export type TaxDataAppliedTaxRateInterface = v.InferOutput<
  typeof TaxDataAppliedTaxRateInterfaceSchema
>

export const TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ rates: v.array(TaxDataAppliedTaxRateInterfaceSchema) })),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsAppliedTaxInterface',
    ),
  ),
  v.metadata({ ref: 'tax-data-order-tax-details-applied-tax-extension-interface' }),
)

export type TaxDataOrderTaxDetailsAppliedTaxExtensionInterface = v.InferOutput<
  typeof TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema
>

export const TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      amount: v.pipe(v.number(), v.description('Tax amount')),
      base_amount: v.pipe(v.number(), v.description('Tax amount in base currency')),
      code: v.optional(v.pipe(v.string(), v.description('Code'))),
      extension_attributes: v.optional(TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema),
      percent: v.optional(v.pipe(v.number(), v.description('Tax Percent'))),
      title: v.optional(v.pipe(v.string(), v.description('Title'))),
    }),
    v.description('Interface OrderTaxDetailsAppliedTaxInterface'),
  ),
  v.metadata({ ref: 'tax-data-order-tax-details-applied-tax-interface' }),
)

export type TaxDataOrderTaxDetailsAppliedTaxInterface = v.InferOutput<
  typeof TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema
>

export const TaxDataOrderTaxDetailsItemExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsItemInterface',
    ),
  ),
  v.metadata({ ref: 'tax-data-order-tax-details-item-extension-interface' }),
)

export type TaxDataOrderTaxDetailsItemExtensionInterface = v.InferOutput<
  typeof TaxDataOrderTaxDetailsItemExtensionInterfaceSchema
>

export const TaxDataOrderTaxDetailsItemInterfaceSchema = v.pipe(
  v.pipe(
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
        type: v.pipe(
          v.string(),
          v.description('Type (shipping, product, weee, gift wrapping, etc)'),
        ),
      }),
    ),
    v.description('Interface OrderTaxDetailsItemInterface'),
  ),
  v.metadata({ ref: 'tax-data-order-tax-details-item-interface' }),
)

export type TaxDataOrderTaxDetailsItemInterface = v.InferOutput<
  typeof TaxDataOrderTaxDetailsItemInterfaceSchema
>

export const SalesDataShippingAssignmentExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingAssignmentInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-shipping-assignment-extension-interface' }),
)

export type SalesDataShippingAssignmentExtensionInterface = v.InferOutput<
  typeof SalesDataShippingAssignmentExtensionInterfaceSchema
>

export const SalesDataOrderItemExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-order-item-extension-interface' }),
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
    v.pipe(
      v.object({
        additional_data: v.optional(v.pipe(v.string(), v.description('Additional data.'))),
        amount_refunded: v.optional(v.pipe(v.number(), v.description('Amount refunded.'))),
        applied_rule_ids: v.optional(v.pipe(v.string(), v.description('Applied rule IDs.'))),
        base_amount_refunded: v.optional(
          v.pipe(v.number(), v.description('Base amount refunded.')),
        ),
        base_cost: v.optional(v.pipe(v.number(), v.description('Base cost.'))),
        base_discount_amount: v.optional(
          v.pipe(v.number(), v.description('Base discount amount.')),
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
        product_id: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Product ID.')),
        ),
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
        row_total_incl_tax: v.optional(
          v.pipe(v.number(), v.description('Row total including tax.')),
        ),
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
        weee_tax_disposition: v.optional(
          v.pipe(v.number(), v.description('WEEE tax disposition.')),
        ),
        weee_tax_row_disposition: v.optional(
          v.pipe(v.number(), v.description('WEEE tax row disposition.')),
        ),
        weight: v.optional(v.pipe(v.number(), v.description('Weight.'))),
      }),
      v.description(
        'Order item interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
      ),
    ),
    v.metadata({ ref: 'sales-data-order-item-interface' }),
  )

export type SalesDataOrderItemInterface = v.InferOutput<typeof SalesDataOrderItemInterfaceSchema>

export const TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'temando-shipping-data-collection-point-order-collection-point-interface' }),
)

export type TemandoShippingDataCollectionPointOrderCollectionPointInterface = v.InferOutput<
  typeof TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema
>

export const TemandoShippingDataOrderShippingExperienceInterfaceSchema = v.pipe(
  v.pipe(
    v.object({ code: v.string(), cost: v.number(), label: v.string() }),
    v.description(
      'Temando Shipping Experience Interface Local representation of a shipping rate in checkout. A set of shipping experiences is the result of creating an order at the Temando platform. (!) Needs to reside in Api namespace because selected shipping experience is exposed to public as a ShippingInterface extension attribute.',
    ),
  ),
  v.metadata({ ref: 'temando-shipping-data-order-shipping-experience-interface' }),
)

export type TemandoShippingDataOrderShippingExperienceInterface = v.InferOutput<
  typeof TemandoShippingDataOrderShippingExperienceInterfaceSchema
>

export const SalesDataShippingExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        collection_point: TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema,
        ext_order_id: v.string(),
        shipping_experience: TemandoShippingDataOrderShippingExperienceInterfaceSchema,
      }),
    ),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-shipping-extension-interface' }),
)

export type SalesDataShippingExtensionInterface = v.InferOutput<
  typeof SalesDataShippingExtensionInterfaceSchema
>

export const SalesDataTotalExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TotalInterface'),
  ),
  v.metadata({ ref: 'sales-data-total-extension-interface' }),
)

export type SalesDataTotalExtensionInterface = v.InferOutput<
  typeof SalesDataTotalExtensionInterfaceSchema
>

export const SalesDataTotalInterfaceSchema = v.pipe(
  v.pipe(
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
        base_shipping_tax_refunded: v.pipe(
          v.number(),
          v.description('Base shipping tax refunded.'),
        ),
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
  ),
  v.metadata({ ref: 'sales-data-total-interface' }),
)

export type SalesDataTotalInterface = v.InferOutput<typeof SalesDataTotalInterfaceSchema>

export const SalesDataShippingInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: SalesDataOrderAddressInterfaceSchema,
        extension_attributes: SalesDataShippingExtensionInterfaceSchema,
        method: v.pipe(v.string(), v.description('Shipping method')),
        total: SalesDataTotalInterfaceSchema,
      }),
    ),
    v.description('Interface ShippingInterface'),
  ),
  v.metadata({ ref: 'sales-data-shipping-interface' }),
)

export type SalesDataShippingInterface = v.InferOutput<typeof SalesDataShippingInterfaceSchema>

export const SalesDataShippingAssignmentInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-shipping-assignment-interface' }),
)

export type SalesDataShippingAssignmentInterface = v.InferOutput<
  typeof SalesDataShippingAssignmentInterfaceSchema
>

export const SalesDataOrderExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-order-extension-interface' }),
)

export type SalesDataOrderExtensionInterface = v.InferOutput<
  typeof SalesDataOrderExtensionInterfaceSchema
>

export const VaultDataPaymentTokenInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      created_at: v.optional(v.pipe(v.string(), v.description('Token creation timestamp'))),
      customer_id: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer ID.')),
      ),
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
  ),
  v.metadata({ ref: 'vault-data-payment-token-interface' }),
)

export type VaultDataPaymentTokenInterface = v.InferOutput<
  typeof VaultDataPaymentTokenInterfaceSchema
>

export const SalesDataOrderPaymentExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ vault_payment_token: VaultDataPaymentTokenInterfaceSchema })),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderPaymentInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-order-payment-extension-interface' }),
)

export type SalesDataOrderPaymentExtensionInterface = v.InferOutput<
  typeof SalesDataOrderPaymentExtensionInterfaceSchema
>

export const SalesDataOrderPaymentInterfaceSchema = v.pipe(
  v.pipe(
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
      cc_ss_start_month: v.optional(
        v.pipe(v.string(), v.description('Credit card SS start month.')),
      ),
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
      echeck_routing_number: v.optional(
        v.pipe(v.string(), v.description('eCheck routing number.')),
      ),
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
  ),
  v.metadata({ ref: 'sales-data-order-payment-interface' }),
)

export type SalesDataOrderPaymentInterface = v.InferOutput<
  typeof SalesDataOrderPaymentInterfaceSchema
>

export const SalesDataOrderStatusHistoryExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderStatusHistoryInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-order-status-history-extension-interface' }),
)

export type SalesDataOrderStatusHistoryExtensionInterface = v.InferOutput<
  typeof SalesDataOrderStatusHistoryExtensionInterfaceSchema
>

export const SalesDataOrderStatusHistoryInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-order-status-history-interface' }),
)

export type SalesDataOrderStatusHistoryInterface = v.InferOutput<
  typeof SalesDataOrderStatusHistoryInterfaceSchema
>

export const SalesDataOrderInterfaceSchema = v.pipe(
  v.pipe(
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
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Can-ship-partially-item flag value.'),
        ),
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
      customer_id: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer ID.')),
      ),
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
      original_increment_id: v.optional(
        v.pipe(v.string(), v.description('Original increment ID.')),
      ),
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
      x_forwarded_for: v.optional(
        v.pipe(v.string(), v.description('X-Forwarded-For field value.')),
      ),
    }),
    v.description(
      'Order interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
    ),
  ),
  v.metadata({ ref: 'sales-data-order-interface' }),
)

export type SalesDataOrderInterface = v.InferOutput<typeof SalesDataOrderInterfaceSchema>

export const SalesDataInvoiceExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-invoice-extension-interface' }),
)

export type SalesDataInvoiceExtensionInterface = v.InferOutput<
  typeof SalesDataInvoiceExtensionInterfaceSchema
>

export const SalesDataInvoiceItemExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-invoice-item-extension-interface' }),
)

export type SalesDataInvoiceItemExtensionInterface = v.InferOutput<
  typeof SalesDataInvoiceItemExtensionInterfaceSchema
>

export const SalesDataInvoiceItemInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      additional_data: v.optional(v.pipe(v.string(), v.description('Additional data.'))),
      base_cost: v.optional(v.pipe(v.number(), v.description('Base cost.'))),
      base_discount_amount: v.optional(v.pipe(v.number(), v.description('Base discount amount.'))),
      base_discount_tax_compensation_amount: v.optional(
        v.pipe(v.number(), v.description('Base discount tax compensation amount.')),
      ),
      base_price: v.optional(v.pipe(v.number(), v.description('Base price.'))),
      base_price_incl_tax: v.optional(
        v.pipe(v.number(), v.description('Base price including tax.')),
      ),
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
  ),
  v.metadata({ ref: 'sales-data-invoice-item-interface' }),
)

export type SalesDataInvoiceItemInterface = v.InferOutput<
  typeof SalesDataInvoiceItemInterfaceSchema
>

export const SalesDataInvoiceInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-invoice-interface' }),
)

export type SalesDataInvoiceInterface = v.InferOutput<typeof SalesDataInvoiceInterfaceSchema>

export const SalesDataInvoiceItemCreationExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemCreationInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-invoice-item-creation-extension-interface' }),
)

export type SalesDataInvoiceItemCreationExtensionInterface = v.InferOutput<
  typeof SalesDataInvoiceItemCreationExtensionInterfaceSchema
>

export const SalesDataInvoiceItemCreationInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(SalesDataInvoiceItemCreationExtensionInterfaceSchema),
      order_item_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order item ID.')),
      qty: v.pipe(v.number(), v.description('Quantity.')),
    }),
    v.description('Input argument for invoice creation Interface InvoiceItemCreationInterface'),
  ),
  v.metadata({ ref: 'sales-data-invoice-item-creation-interface' }),
)

export type SalesDataInvoiceItemCreationInterface = v.InferOutput<
  typeof SalesDataInvoiceItemCreationInterfaceSchema
>

export const SalesDataInvoiceSearchResultInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-invoice-search-result-interface' }),
)

export type SalesDataInvoiceSearchResultInterface = v.InferOutput<
  typeof SalesDataInvoiceSearchResultInterfaceSchema
>

export const SalesDataOrderItemSearchResultInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-order-item-search-result-interface' }),
)

export type SalesDataOrderItemSearchResultInterface = v.InferOutput<
  typeof SalesDataOrderItemSearchResultInterfaceSchema
>

export const SalesDataOrderSearchResultInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-order-search-result-interface' }),
)

export type SalesDataOrderSearchResultInterface = v.InferOutput<
  typeof SalesDataOrderSearchResultInterfaceSchema
>

export const SalesDataOrderStatusHistorySearchResultInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-order-status-history-search-result-interface' }),
)

export type SalesDataOrderStatusHistorySearchResultInterface = v.InferOutput<
  typeof SalesDataOrderStatusHistorySearchResultInterfaceSchema
>

export const SalesDataShipmentCommentCreationExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentCreationInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-shipment-comment-creation-extension-interface' }),
)

export type SalesDataShipmentCommentCreationExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentCommentCreationExtensionInterfaceSchema
>

export const SalesDataShipmentCommentCreationInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      comment: v.pipe(v.string(), v.description('Comment.')),
      extension_attributes: v.optional(SalesDataShipmentCommentCreationExtensionInterfaceSchema),
      is_visible_on_front: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Is-visible-on-storefront flag value.'),
      ),
    }),
    v.description('Interface ShipmentCommentCreationInterface'),
  ),
  v.metadata({ ref: 'sales-data-shipment-comment-creation-interface' }),
)

export type SalesDataShipmentCommentCreationInterface = v.InferOutput<
  typeof SalesDataShipmentCommentCreationInterfaceSchema
>

export const SalesDataShipmentCommentExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-shipment-comment-extension-interface' }),
)

export type SalesDataShipmentCommentExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentCommentExtensionInterfaceSchema
>

export const SalesDataShipmentCommentInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-shipment-comment-interface' }),
)

export type SalesDataShipmentCommentInterface = v.InferOutput<
  typeof SalesDataShipmentCommentInterfaceSchema
>

export const SalesDataShipmentCommentSearchResultInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-shipment-comment-search-result-interface' }),
)

export type SalesDataShipmentCommentSearchResultInterface = v.InferOutput<
  typeof SalesDataShipmentCommentSearchResultInterfaceSchema
>

export const SalesDataShipmentCreationArgumentsExtensionInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-shipment-creation-arguments-extension-interface' }),
)

export type SalesDataShipmentCreationArgumentsExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataShipmentCreationArgumentsInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        extension_attributes: SalesDataShipmentCreationArgumentsExtensionInterfaceSchema,
      }),
    ),
    v.description('Interface for creation arguments for Shipment.'),
  ),
  v.metadata({ ref: 'sales-data-shipment-creation-arguments-interface' }),
)

export type SalesDataShipmentCreationArgumentsInterface = v.InferOutput<
  typeof SalesDataShipmentCreationArgumentsInterfaceSchema
>

export const SalesDataShipmentExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ext_location_id: v.string(),
        ext_return_shipment_id: v.string(),
        ext_shipment_id: v.string(),
        ext_tracking_reference: v.string(),
        ext_tracking_url: v.string(),
      }),
    ),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-shipment-extension-interface' }),
)

export type SalesDataShipmentExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentExtensionInterfaceSchema
>

export const SalesDataShipmentItemExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-shipment-item-extension-interface' }),
)

export type SalesDataShipmentItemExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentItemExtensionInterfaceSchema
>

export const SalesDataShipmentItemInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-shipment-item-interface' }),
)

export type SalesDataShipmentItemInterface = v.InferOutput<
  typeof SalesDataShipmentItemInterfaceSchema
>

export const SalesDataShipmentPackageExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-shipment-package-extension-interface' }),
)

export type SalesDataShipmentPackageExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentPackageExtensionInterfaceSchema
>

export const SalesDataShipmentPackageInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ extension_attributes: SalesDataShipmentPackageExtensionInterfaceSchema })),
    v.description(
      'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
    ),
  ),
  v.metadata({ ref: 'sales-data-shipment-package-interface' }),
)

export type SalesDataShipmentPackageInterface = v.InferOutput<
  typeof SalesDataShipmentPackageInterfaceSchema
>

export const SalesDataShipmentTrackExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-shipment-track-extension-interface' }),
)

export type SalesDataShipmentTrackExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentTrackExtensionInterfaceSchema
>

export const SalesDataShipmentTrackInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-shipment-track-interface' }),
)

export type SalesDataShipmentTrackInterface = v.InferOutput<
  typeof SalesDataShipmentTrackInterfaceSchema
>

export const SalesDataShipmentInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      billing_address_id: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Billing address ID.')),
      ),
      comments: v.pipe(
        v.array(SalesDataShipmentCommentInterfaceSchema),
        v.description('Array of comments.'),
      ),
      created_at: v.optional(v.pipe(v.string(), v.description('Created-at timestamp.'))),
      customer_id: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Customer ID.')),
      ),
      email_sent: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Email-sent flag value.')),
      ),
      entity_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Shipment ID.'))),
      extension_attributes: v.optional(SalesDataShipmentExtensionInterfaceSchema),
      increment_id: v.optional(v.pipe(v.string(), v.description('Increment ID.'))),
      items: v.pipe(
        v.array(SalesDataShipmentItemInterfaceSchema),
        v.description('Array of items.'),
      ),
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
  ),
  v.metadata({ ref: 'sales-data-shipment-interface' }),
)

export type SalesDataShipmentInterface = v.InferOutput<typeof SalesDataShipmentInterfaceSchema>

export const SalesDataShipmentItemCreationExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemCreationInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-shipment-item-creation-extension-interface' }),
)

export type SalesDataShipmentItemCreationExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentItemCreationExtensionInterfaceSchema
>

export const SalesDataShipmentItemCreationInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(SalesDataShipmentItemCreationExtensionInterfaceSchema),
      order_item_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Order item ID.')),
      qty: v.pipe(v.number(), v.description('Quantity.')),
    }),
    v.description(
      'Input argument for shipment item creation Interface ShipmentItemCreationInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-shipment-item-creation-interface' }),
)

export type SalesDataShipmentItemCreationInterface = v.InferOutput<
  typeof SalesDataShipmentItemCreationInterfaceSchema
>

export const SalesDataShipmentPackageCreationExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageCreationInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-shipment-package-creation-extension-interface' }),
)

export type SalesDataShipmentPackageCreationExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentPackageCreationExtensionInterfaceSchema
>

export const SalesDataShipmentPackageCreationInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ extension_attributes: SalesDataShipmentPackageCreationExtensionInterfaceSchema }),
    ),
    v.description(
      'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
    ),
  ),
  v.metadata({ ref: 'sales-data-shipment-package-creation-interface' }),
)

export type SalesDataShipmentPackageCreationInterface = v.InferOutput<
  typeof SalesDataShipmentPackageCreationInterfaceSchema
>

export const SalesDataShipmentSearchResultInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-shipment-search-result-interface' }),
)

export type SalesDataShipmentSearchResultInterface = v.InferOutput<
  typeof SalesDataShipmentSearchResultInterfaceSchema
>

export const SalesDataShipmentTrackCreationExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackCreationInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-shipment-track-creation-extension-interface' }),
)

export type SalesDataShipmentTrackCreationExtensionInterface = v.InferOutput<
  typeof SalesDataShipmentTrackCreationExtensionInterfaceSchema
>

export const SalesDataShipmentTrackCreationInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      carrier_code: v.pipe(v.string(), v.description('Carrier code.')),
      extension_attributes: v.optional(SalesDataShipmentTrackCreationExtensionInterfaceSchema),
      title: v.pipe(v.string(), v.description('Title.')),
      track_number: v.pipe(v.string(), v.description('Track number.')),
    }),
    v.description('Shipment Track Creation interface.'),
  ),
  v.metadata({ ref: 'sales-data-shipment-track-creation-interface' }),
)

export type SalesDataShipmentTrackCreationInterface = v.InferOutput<
  typeof SalesDataShipmentTrackCreationInterfaceSchema
>

export const SalesDataTransactionExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TransactionInterface',
    ),
  ),
  v.metadata({ ref: 'sales-data-transaction-extension-interface' }),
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
    ),
    v.metadata({ ref: 'sales-data-transaction-interface' }),
  )

export type SalesDataTransactionInterface = v.InferOutput<
  typeof SalesDataTransactionInterfaceSchema
>

export const SalesDataTransactionSearchResultInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-data-transaction-search-result-interface' }),
)

export type SalesDataTransactionSearchResultInterface = v.InferOutput<
  typeof SalesDataTransactionSearchResultInterfaceSchema
>

export const SalesRuleDataConditionExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\ConditionInterface',
    ),
  ),
  v.metadata({ ref: 'sales-rule-data-condition-extension-interface' }),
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
    ),
    v.metadata({ ref: 'sales-rule-data-condition-interface' }),
  )

export type SalesRuleDataConditionInterface = v.InferOutput<
  typeof SalesRuleDataConditionInterfaceSchema
>

export const SalesRuleDataCouponExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponInterface',
    ),
  ),
  v.metadata({ ref: 'sales-rule-data-coupon-extension-interface' }),
)

export type SalesRuleDataCouponExtensionInterface = v.InferOutput<
  typeof SalesRuleDataCouponExtensionInterfaceSchema
>

export const SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponGenerationSpecInterface',
    ),
  ),
  v.metadata({ ref: 'sales-rule-data-coupon-generation-spec-extension-interface' }),
)

export type SalesRuleDataCouponGenerationSpecExtensionInterface = v.InferOutput<
  typeof SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema
>

export const SalesRuleDataCouponGenerationSpecInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sales-rule-data-coupon-generation-spec-interface' }),
)

export type SalesRuleDataCouponGenerationSpecInterface = v.InferOutput<
  typeof SalesRuleDataCouponGenerationSpecInterfaceSchema
>

export const SalesRuleDataCouponInterfaceSchema = v.pipe(
  v.pipe(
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
      usage_limit: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Usage limit')),
      ),
      usage_per_customer: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Usage limit per customer')),
      ),
    }),
    v.description('Interface CouponInterface'),
  ),
  v.metadata({ ref: 'sales-rule-data-coupon-interface' }),
)

export type SalesRuleDataCouponInterface = v.InferOutput<typeof SalesRuleDataCouponInterfaceSchema>

export const SalesRuleDataCouponMassDeleteResultInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      failed_items: v.pipe(v.array(v.string()), v.description('List of failed items.')),
      missing_items: v.pipe(v.array(v.string()), v.description('List of missing items.')),
    }),
    v.description('Coupon mass delete results interface.'),
  ),
  v.metadata({ ref: 'sales-rule-data-coupon-mass-delete-result-interface' }),
)

export type SalesRuleDataCouponMassDeleteResultInterface = v.InferOutput<
  typeof SalesRuleDataCouponMassDeleteResultInterfaceSchema
>

export const SalesRuleDataCouponSearchResultInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(SalesRuleDataCouponInterfaceSchema), v.description('Rules.')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'sales-rule-data-coupon-search-result-interface' }),
)

export type SalesRuleDataCouponSearchResultInterface = v.InferOutput<
  typeof SalesRuleDataCouponSearchResultInterfaceSchema
>

export const SalesRuleDataRuleExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ reward_points_delta: v.pipe(v.number(), v.integer()) })),
    v.description(
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleInterface',
    ),
  ),
  v.metadata({ ref: 'sales-rule-data-rule-extension-interface' }),
)

export type SalesRuleDataRuleExtensionInterface = v.InferOutput<
  typeof SalesRuleDataRuleExtensionInterfaceSchema
>

export const SalesRuleDataRuleLabelExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleLabelInterface',
    ),
  ),
  v.metadata({ ref: 'sales-rule-data-rule-label-extension-interface' }),
)

export type SalesRuleDataRuleLabelExtensionInterface = v.InferOutput<
  typeof SalesRuleDataRuleLabelExtensionInterfaceSchema
>

export const SalesRuleDataRuleLabelInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(SalesRuleDataRuleLabelExtensionInterfaceSchema),
      store_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('StoreId')),
      store_label: v.pipe(v.string(), v.description('The label for the store')),
    }),
    v.description('Interface RuleLabelInterface'),
  ),
  v.metadata({ ref: 'sales-rule-data-rule-label-interface' }),
)

export type SalesRuleDataRuleLabelInterface = v.InferOutput<
  typeof SalesRuleDataRuleLabelInterfaceSchema
>

export const SalesRuleDataRuleInterfaceSchema = v.pipe(
  v.pipe(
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
      discount_qty: v.optional(
        v.pipe(v.number(), v.description('Maximum qty discount is applied')),
      ),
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
  ),
  v.metadata({ ref: 'sales-rule-data-rule-interface' }),
)

export type SalesRuleDataRuleInterface = v.InferOutput<typeof SalesRuleDataRuleInterfaceSchema>

export const SalesRuleDataRuleSearchResultInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(SalesRuleDataRuleInterfaceSchema), v.description('Rules.')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'sales-rule-data-rule-search-result-interface' }),
)

export type SalesRuleDataRuleSearchResultInterface = v.InferOutput<
  typeof SalesRuleDataRuleSearchResultInterfaceSchema
>

export const SharedCatalogDataSharedCatalogInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      created_at: v.pipe(v.string(), v.description('Created time for Shared Catalog.')),
      created_by: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Admin id for Shared Catalog.'),
      ),
      customer_group_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Customer Group Id.'),
      ),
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
  ),
  v.metadata({ ref: 'shared-catalog-data-shared-catalog-interface' }),
)

export type SharedCatalogDataSharedCatalogInterface = v.InferOutput<
  typeof SharedCatalogDataSharedCatalogInterfaceSchema
>

export const SharedCatalogDataSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(
        v.array(SharedCatalogDataSharedCatalogInterfaceSchema),
        v.description('Shared Catalog list.'),
      ),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface for Shared Catalog search results.'),
  ),
  v.metadata({ ref: 'shared-catalog-data-search-results-interface' }),
)

export type SharedCatalogDataSearchResultsInterface = v.InferOutput<
  typeof SharedCatalogDataSearchResultsInterfaceSchema
>

export const StoreDataGroupExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\GroupInterface'),
  ),
  v.metadata({ ref: 'store-data-group-extension-interface' }),
)

export type StoreDataGroupExtensionInterface = v.InferOutput<
  typeof StoreDataGroupExtensionInterfaceSchema
>

export const StoreDataGroupInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'store-data-group-interface' }),
)

export type StoreDataGroupInterface = v.InferOutput<typeof StoreDataGroupInterfaceSchema>

export const StoreDataStoreConfigExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreConfigInterface',
    ),
  ),
  v.metadata({ ref: 'store-data-store-config-extension-interface' }),
)

export type StoreDataStoreConfigExtensionInterface = v.InferOutput<
  typeof StoreDataStoreConfigExtensionInterfaceSchema
>

export const StoreDataStoreConfigInterfaceSchema = v.pipe(
  v.pipe(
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
      secure_base_media_url: v.pipe(
        v.string(),
        v.description('Secure base media URL for the store'),
      ),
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
  ),
  v.metadata({ ref: 'store-data-store-config-interface' }),
)

export type StoreDataStoreConfigInterface = v.InferOutput<
  typeof StoreDataStoreConfigInterfaceSchema
>

export const StoreDataStoreExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreInterface'),
  ),
  v.metadata({ ref: 'store-data-store-extension-interface' }),
)

export type StoreDataStoreExtensionInterface = v.InferOutput<
  typeof StoreDataStoreExtensionInterfaceSchema
>

export const StoreDataStoreInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.string(),
      extension_attributes: v.optional(StoreDataStoreExtensionInterfaceSchema),
      id: v.pipe(v.number(), v.integer()),
      name: v.pipe(v.string(), v.description('Store name')),
      store_group_id: v.pipe(v.number(), v.integer()),
      website_id: v.pipe(v.number(), v.integer()),
    }),
    v.description('Store interface'),
  ),
  v.metadata({ ref: 'store-data-store-interface' }),
)

export type StoreDataStoreInterface = v.InferOutput<typeof StoreDataStoreInterfaceSchema>

export const StoreDataWebsiteExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\WebsiteInterface',
    ),
  ),
  v.metadata({ ref: 'store-data-website-extension-interface' }),
)

export type StoreDataWebsiteExtensionInterface = v.InferOutput<
  typeof StoreDataWebsiteExtensionInterfaceSchema
>

export const StoreDataWebsiteInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.string(),
      default_group_id: v.pipe(v.number(), v.integer()),
      extension_attributes: v.optional(StoreDataWebsiteExtensionInterfaceSchema),
      id: v.pipe(v.number(), v.integer()),
      name: v.pipe(v.string(), v.description('Website name')),
    }),
    v.description('Website interface'),
  ),
  v.metadata({ ref: 'store-data-website-interface' }),
)

export type StoreDataWebsiteInterface = v.InferOutput<typeof StoreDataWebsiteInterfaceSchema>

export const TaxDataTaxClassExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxClassInterface'),
  ),
  v.metadata({ ref: 'tax-data-tax-class-extension-interface' }),
)

export type TaxDataTaxClassExtensionInterface = v.InferOutput<
  typeof TaxDataTaxClassExtensionInterfaceSchema
>

export const TaxDataTaxClassInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      class_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Tax class ID.'))),
      class_name: v.pipe(v.string(), v.description('Tax class name.')),
      class_type: v.pipe(v.string(), v.description('Tax class type.')),
      extension_attributes: v.optional(TaxDataTaxClassExtensionInterfaceSchema),
    }),
    v.description('Tax class interface.'),
  ),
  v.metadata({ ref: 'tax-data-tax-class-interface' }),
)

export type TaxDataTaxClassInterface = v.InferOutput<typeof TaxDataTaxClassInterfaceSchema>

export const TaxDataTaxClassSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(TaxDataTaxClassInterfaceSchema), v.description('Items')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface for tax class search results.'),
  ),
  v.metadata({ ref: 'tax-data-tax-class-search-results-interface' }),
)

export type TaxDataTaxClassSearchResultsInterface = v.InferOutput<
  typeof TaxDataTaxClassSearchResultsInterfaceSchema
>

export const TaxDataTaxRateExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateInterface'),
  ),
  v.metadata({ ref: 'tax-data-tax-rate-extension-interface' }),
)

export type TaxDataTaxRateExtensionInterface = v.InferOutput<
  typeof TaxDataTaxRateExtensionInterfaceSchema
>

export const TaxDataTaxRateTitleExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateTitleInterface',
    ),
  ),
  v.metadata({ ref: 'tax-data-tax-rate-title-extension-interface' }),
)

export type TaxDataTaxRateTitleExtensionInterface = v.InferOutput<
  typeof TaxDataTaxRateTitleExtensionInterfaceSchema
>

export const TaxDataTaxRateTitleInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      extension_attributes: v.optional(TaxDataTaxRateTitleExtensionInterfaceSchema),
      store_id: v.pipe(v.string(), v.description('Store id')),
      value: v.pipe(v.string(), v.description('Title value')),
    }),
    v.description('Tax rate title interface.'),
  ),
  v.metadata({ ref: 'tax-data-tax-rate-title-interface' }),
)

export type TaxDataTaxRateTitleInterface = v.InferOutput<typeof TaxDataTaxRateTitleInterfaceSchema>

export const TaxDataTaxRateInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(v.string(), v.description('Tax rate code')),
      extension_attributes: v.optional(TaxDataTaxRateExtensionInterfaceSchema),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Id'))),
      rate: v.pipe(v.number(), v.description('Tax rate in percentage')),
      region_name: v.optional(v.pipe(v.string(), v.description('Region name'))),
      tax_country_id: v.pipe(v.string(), v.description('Country id')),
      tax_postcode: v.optional(v.pipe(v.string(), v.description('Postcode'))),
      tax_region_id: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Region id')),
      ),
      titles: v.optional(
        v.pipe(v.array(TaxDataTaxRateTitleInterfaceSchema), v.description('Tax rate titles')),
      ),
      zip_from: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Zip range from')),
      ),
      zip_is_range: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Zip is range')),
      ),
      zip_to: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Zip range to'))),
    }),
    v.description('Tax rate interface.'),
  ),
  v.metadata({ ref: 'tax-data-tax-rate-interface' }),
)

export type TaxDataTaxRateInterface = v.InferOutput<typeof TaxDataTaxRateInterfaceSchema>

export const TaxDataTaxRateSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(TaxDataTaxRateInterfaceSchema), v.description('Items')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface for tax rate search results.'),
  ),
  v.metadata({ ref: 'tax-data-tax-rate-search-results-interface' }),
)

export type TaxDataTaxRateSearchResultsInterface = v.InferOutput<
  typeof TaxDataTaxRateSearchResultsInterfaceSchema
>

export const TaxDataTaxRuleExtensionInterfaceSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRuleInterface'),
  ),
  v.metadata({ ref: 'tax-data-tax-rule-extension-interface' }),
)

export type TaxDataTaxRuleExtensionInterface = v.InferOutput<
  typeof TaxDataTaxRuleExtensionInterfaceSchema
>

export const TaxDataTaxRuleInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'tax-data-tax-rule-interface' }),
)

export type TaxDataTaxRuleInterface = v.InferOutput<typeof TaxDataTaxRuleInterfaceSchema>

export const TaxDataTaxRuleSearchResultsInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(v.array(TaxDataTaxRuleInterfaceSchema), v.description('Items')),
      search_criteria: FrameworkSearchCriteriaInterfaceSchema,
      total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count.')),
    }),
    v.description('Interface for tax rule search results.'),
  ),
  v.metadata({ ref: 'tax-data-tax-rule-search-results-interface' }),
)

export type TaxDataTaxRuleSearchResultsInterface = v.InferOutput<
  typeof TaxDataTaxRuleSearchResultsInterfaceSchema
>

export const TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'temando-shipping-data-collection-point-quote-collection-point-interface' }),
)

export type TemandoShippingDataCollectionPointQuoteCollectionPointInterface = v.InferOutput<
  typeof TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema
>

export const TemandoShippingDataCollectionPointSearchRequestInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      country_id: v.string(),
      pending: v.boolean(),
      postcode: v.string(),
      shipping_address_id: v.pipe(v.number(), v.integer()),
    }),
    v.description('Temando Collection Point Search Request Interface'),
  ),
  v.metadata({ ref: 'temando-shipping-data-collection-point-search-request-interface' }),
)

export type TemandoShippingDataCollectionPointSearchRequestInterface = v.InferOutput<
  typeof TemandoShippingDataCollectionPointSearchRequestInterfaceSchema
>

export const AmazonPaymentAddressManagementV1GetBillingAddressPutAmazonpaymentaddressmanagementv1getbillingaddressputbodyRequestBody =
  {
    content: {
      'application/json': { schema: resolver(v.object({ addressConsentToken: v.string() })) },
      'application/xml': { schema: resolver(v.object({ addressConsentToken: v.string() })) },
    },
  }
export const BundleProductLinkManagementV1SaveChildPutBundleproductlinkmanagementv1savechildputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ linkedProduct: BundleDataLinkInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(v.object({ linkedProduct: BundleDataLinkInterfaceSchema })),
      },
    },
  }
export const BundleProductOptionManagementV1SavePostBundleproductoptionmanagementv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ option: BundleDataOptionInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(v.object({ option: BundleDataOptionInterfaceSchema })),
      },
    },
  }
export const CatalogBasePriceStorageV1GetPostCatalogbasepricestoragev1getpostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(v.object({ skus: v.array(v.string()) })) },
    'application/xml': { schema: resolver(v.object({ skus: v.array(v.string()) })) },
  },
}
export const CatalogCategoryLinkRepositoryV1SavePostCatalogcategorylinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(v.object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })),
      },
    },
  }
export const CatalogCategoryRepositoryV1SavePostCatalogcategoryrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ category: CatalogDataCategoryInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(v.object({ category: CatalogDataCategoryInterfaceSchema })),
      },
    },
  }
export const CatalogProductAttributeGroupRepositoryV1SavePostCatalogproductattributegrouprepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ group: EavDataAttributeGroupInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(v.object({ group: EavDataAttributeGroupInterfaceSchema })),
      },
    },
  }
export const CatalogProductAttributeMediaGalleryManagementV1CreatePostCatalogproductattributemediagallerymanagementv1createpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
        ),
      },
    },
  }
export const CatalogProductAttributeRepositoryV1SavePostCatalogproductattributerepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ attribute: CatalogDataProductAttributeInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(v.object({ attribute: CatalogDataProductAttributeInterfaceSchema })),
      },
    },
  }
export const CatalogProductCustomOptionRepositoryV1SavePostCatalogproductcustomoptionrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ option: CatalogDataProductCustomOptionInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(v.object({ option: CatalogDataProductCustomOptionInterfaceSchema })),
      },
    },
  }
export const CatalogProductRepositoryV1SavePostCatalogproductrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          product: CatalogDataProductInterfaceSchema,
          saveOptions: v.optional(v.boolean()),
        }),
      ),
    },
    'application/xml': {
      schema: resolver(
        v.object({
          product: CatalogDataProductInterfaceSchema,
          saveOptions: v.optional(v.boolean()),
        }),
      ),
    },
  },
}
export const CatalogProductWebsiteLinkRepositoryV1SavePostCatalogproductwebsitelinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
        ),
      },
    },
  }
export const CatalogSpecialPriceStorageV1UpdatePostCatalogspecialpricestoragev1updatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ prices: v.array(CatalogDataSpecialPriceInterfaceSchema) })),
      },
      'application/xml': {
        schema: resolver(v.object({ prices: v.array(CatalogDataSpecialPriceInterfaceSchema) })),
      },
    },
  }
export const CatalogTierPriceStorageV1UpdatePostCatalogtierpricestoragev1updatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) })),
      },
      'application/xml': {
        schema: resolver(v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) })),
      },
    },
  }
export const CheckoutGuestPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutguestpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({
            billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
            email: v.string(),
            paymentMethod: QuoteDataPaymentInterfaceSchema,
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({
            billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
            email: v.string(),
            paymentMethod: QuoteDataPaymentInterfaceSchema,
          }),
        ),
      },
    },
  }
export const CheckoutPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({
            billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
            paymentMethod: QuoteDataPaymentInterfaceSchema,
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({
            billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
            paymentMethod: QuoteDataPaymentInterfaceSchema,
          }),
        ),
      },
    },
  }
export const CheckoutShippingInformationManagementV1SaveAddressInformationPostCheckoutshippinginformationmanagementv1saveaddressinformationpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
        ),
      },
    },
  }
export const CheckoutTotalsInformationManagementV1CalculatePostCheckouttotalsinformationmanagementv1calculatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
        ),
      },
    },
  }
export const CmsBlockRepositoryV1SavePostCmsblockrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(v.object({ block: CmsDataBlockInterfaceSchema })) },
    'application/xml': { schema: resolver(v.object({ block: CmsDataBlockInterfaceSchema })) },
  },
}
export const CmsPageRepositoryV1SavePostCmspagerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(v.object({ page: CmsDataPageInterfaceSchema })) },
    'application/xml': { schema: resolver(v.object({ page: CmsDataPageInterfaceSchema })) },
  },
}
export const CompanyCompanyRepositoryV1SavePostCompanycompanyrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(v.object({ company: CompanyDataCompanyInterfaceSchema })),
    },
    'application/xml': {
      schema: resolver(v.object({ company: CompanyDataCompanyInterfaceSchema })),
    },
  },
}
export const CompanyCreditCreditBalanceManagementV1DecreasePostCompanycreditcreditbalancemanagementv1decreasepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({
            comment: v.optional(v.pipe(v.string(), v.description('[optional]'))),
            currency: v.string(),
            operationType: v.pipe(v.number(), v.integer()),
            options: v.optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
            value: v.number(),
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({
            comment: v.optional(v.pipe(v.string(), v.description('[optional]'))),
            currency: v.string(),
            operationType: v.pipe(v.number(), v.integer()),
            options: v.optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
            value: v.number(),
          }),
        ),
      },
    },
  }
export const CompanyRoleRepositoryV1SavePostCompanyrolerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(v.object({ role: CompanyDataRoleInterfaceSchema })) },
    'application/xml': { schema: resolver(v.object({ role: CompanyDataRoleInterfaceSchema })) },
  },
}
export const CompanyTeamRepositoryV1CreatePostCompanyteamrepositoryv1createpostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(v.object({ team: CompanyDataTeamInterfaceSchema })) },
    'application/xml': { schema: resolver(v.object({ team: CompanyDataTeamInterfaceSchema })) },
  },
}
export const ConfigurableProductOptionRepositoryV1SavePostConfigurableproductoptionrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ option: ConfigurableProductDataOptionInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(v.object({ option: ConfigurableProductDataOptionInterfaceSchema })),
      },
    },
  }
export const CustomerAccountManagementV1ActivateByIdPutCustomeraccountmanagementv1activatebyidputbodyRequestBody =
  {
    content: {
      'application/json': { schema: resolver(v.object({ confirmationKey: v.string() })) },
      'application/xml': { schema: resolver(v.object({ confirmationKey: v.string() })) },
    },
  }
export const CustomerCustomerRepositoryV1SavePutCustomercustomerrepositoryv1saveputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({
            customer: CustomerDataCustomerInterfaceSchema,
            passwordHash: v.optional(v.string()),
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({
            customer: CustomerDataCustomerInterfaceSchema,
            passwordHash: v.optional(v.string()),
          }),
        ),
      },
    },
  }
export const CustomerGroupRepositoryV1SavePostCustomergrouprepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(v.object({ group: CustomerDataGroupInterfaceSchema })) },
    'application/xml': { schema: resolver(v.object({ group: CustomerDataGroupInterfaceSchema })) },
  },
}
export const DownloadableLinkRepositoryV1SavePostDownloadablelinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({
            isGlobalScopeContent: v.optional(v.boolean()),
            link: DownloadableDataLinkInterfaceSchema,
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({
            isGlobalScopeContent: v.optional(v.boolean()),
            link: DownloadableDataLinkInterfaceSchema,
          }),
        ),
      },
    },
  }
export const DownloadableSampleRepositoryV1SavePostDownloadablesamplerepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({
            isGlobalScopeContent: v.optional(v.boolean()),
            sample: DownloadableDataSampleInterfaceSchema,
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({
            isGlobalScopeContent: v.optional(v.boolean()),
            sample: DownloadableDataSampleInterfaceSchema,
          }),
        ),
      },
    },
  }
export const EavAttributeSetRepositoryV1SavePutEavattributesetrepositoryv1saveputbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(v.object({ attributeSet: EavDataAttributeSetInterfaceSchema })),
    },
    'application/xml': {
      schema: resolver(v.object({ attributeSet: EavDataAttributeSetInterfaceSchema })),
    },
  },
}
export const GiftCardAccountGuestGiftCardAccountManagementV1AddGiftCardPostGiftcardaccountguestgiftcardaccountmanagementv1addgiftcardpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
        ),
      },
    },
  }
export const GiftMessageCartRepositoryV1SavePostGiftmessagecartrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
      },
    },
  }
export const GiftRegistryShippingMethodManagementV1EstimateByRegistryIdPostGiftregistryshippingmethodmanagementv1estimatebyregistryidpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({
            registryId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The estimate registry id'),
            ),
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({
            registryId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The estimate registry id'),
            ),
          }),
        ),
      },
    },
  }
export const GiftWrappingWrappingRepositoryV1SavePostGiftwrappingwrappingrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({
            data: GiftWrappingDataWrappingInterfaceSchema,
            storeId: v.optional(v.pipe(v.number(), v.integer())),
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({
            data: GiftWrappingDataWrappingInterfaceSchema,
            storeId: v.optional(v.pipe(v.number(), v.integer())),
          }),
        ),
      },
    },
  }
export const IntegrationAdminTokenServiceV1CreateAdminAccessTokenPostIntegrationadmintokenservicev1createadminaccesstokenpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ password: v.string(), username: v.string() })),
      },
      'application/xml': {
        schema: resolver(v.object({ password: v.string(), username: v.string() })),
      },
    },
  }
export const QuoteBillingAddressManagementV1AssignPostQuotebillingaddressmanagementv1assignpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({
            address: QuoteDataAddressInterfaceSchema,
            useForShipping: v.optional(v.boolean()),
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({
            address: QuoteDataAddressInterfaceSchema,
            useForShipping: v.optional(v.boolean()),
          }),
        ),
      },
    },
  }
export const QuoteCartItemRepositoryV1SavePostQuotecartitemrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(v.object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    },
    'application/xml': {
      schema: resolver(v.object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    },
  },
}
export const QuoteCartManagementV1AssignCustomerPutQuotecartmanagementv1assigncustomerputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({
            customerId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The customer ID.')),
            storeId: v.pipe(v.number(), v.integer()),
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({
            customerId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The customer ID.')),
            storeId: v.pipe(v.number(), v.integer()),
          }),
        ),
      },
    },
  }
export const QuoteCartManagementV1PlaceOrderPutQuotecartmanagementv1placeorderputbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ paymentMethod: QuoteDataPaymentInterfaceSchema }))),
    },
    'application/xml': {
      schema: resolver(v.partial(v.object({ paymentMethod: QuoteDataPaymentInterfaceSchema }))),
    },
  },
}
export const QuoteCartRepositoryV1SavePutQuotecartrepositoryv1saveputbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(v.object({ quote: QuoteDataCartInterfaceSchema })) },
    'application/xml': { schema: resolver(v.object({ quote: QuoteDataCartInterfaceSchema })) },
  },
}
export const QuoteCartTotalManagementV1CollectTotalsPutQuotecarttotalmanagementv1collecttotalsputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({
            additionalData: v.optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
            paymentMethod: QuoteDataPaymentInterfaceSchema,
            shippingCarrierCode: v.optional(v.pipe(v.string(), v.description('The carrier code.'))),
            shippingMethodCode: v.optional(
              v.pipe(v.string(), v.description('The shipping method code.')),
            ),
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({
            additionalData: v.optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
            paymentMethod: QuoteDataPaymentInterfaceSchema,
            shippingCarrierCode: v.optional(v.pipe(v.string(), v.description('The carrier code.'))),
            shippingMethodCode: v.optional(
              v.pipe(v.string(), v.description('The shipping method code.')),
            ),
          }),
        ),
      },
    },
  }
export const QuotePaymentMethodManagementV1SetPutQuotepaymentmethodmanagementv1setputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ method: QuoteDataPaymentInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(v.object({ method: QuoteDataPaymentInterfaceSchema })),
      },
    },
  }
export const QuoteShipmentEstimationV1EstimateByExtendedAddressPostQuoteshipmentestimationv1estimatebyextendedaddresspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ address: QuoteDataAddressInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(v.object({ address: QuoteDataAddressInterfaceSchema })),
      },
    },
  }
export const QuoteShippingMethodManagementV1EstimateByAddressIdPostQuoteshippingmethodmanagementv1estimatebyaddressidpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({
            addressId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The estimate address id'),
            ),
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({
            addressId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The estimate address id'),
            ),
          }),
        ),
      },
    },
  }
export const RmaRmaManagementV1SaveRmaPostRmarmamanagementv1savermapostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(v.object({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    },
    'application/xml': { schema: resolver(v.object({ rmaDataObject: RmaDataRmaInterfaceSchema })) },
  },
}
export const SalesOrderRepositoryV1SavePostSalesorderrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(v.object({ entity: SalesDataOrderInterfaceSchema })) },
    'application/xml': { schema: resolver(v.object({ entity: SalesDataOrderInterfaceSchema })) },
  },
}
export const SalesRuleCouponRepositoryV1SavePostSalesrulecouponrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ coupon: SalesRuleDataCouponInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(v.object({ coupon: SalesRuleDataCouponInterfaceSchema })),
      },
    },
  }
export const SalesRuleRuleRepositoryV1SavePostSalesrulerulerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(v.object({ rule: SalesRuleDataRuleInterfaceSchema })) },
    'application/xml': { schema: resolver(v.object({ rule: SalesRuleDataRuleInterfaceSchema })) },
  },
}
export const SharedCatalogCategoryManagementV1AssignCategoriesPostSharedcatalogcategorymanagementv1assigncategoriespostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ categories: v.array(CatalogDataCategoryInterfaceSchema) })),
      },
      'application/xml': {
        schema: resolver(v.object({ categories: v.array(CatalogDataCategoryInterfaceSchema) })),
      },
    },
  }
export const SharedCatalogCompanyManagementV1AssignCompaniesPostSharedcatalogcompanymanagementv1assigncompaniespostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ companies: v.array(CompanyDataCompanyInterfaceSchema) })),
      },
      'application/xml': {
        schema: resolver(v.object({ companies: v.array(CompanyDataCompanyInterfaceSchema) })),
      },
    },
  }
export const SharedCatalogProductManagementV1AssignProductsPostSharedcatalogproductmanagementv1assignproductspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ products: v.array(CatalogDataProductInterfaceSchema) })),
      },
      'application/xml': {
        schema: resolver(v.object({ products: v.array(CatalogDataProductInterfaceSchema) })),
      },
    },
  }
export const SharedCatalogSharedCatalogRepositoryV1SavePostSharedcatalogsharedcatalogrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
        ),
      },
    },
  }
export const TaxTaxClassRepositoryV1SavePostTaxtaxclassrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(v.object({ taxClass: TaxDataTaxClassInterfaceSchema })),
    },
    'application/xml': { schema: resolver(v.object({ taxClass: TaxDataTaxClassInterfaceSchema })) },
  },
}
export const TaxTaxRateRepositoryV1SavePostTaxtaxraterepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(v.object({ taxRate: TaxDataTaxRateInterfaceSchema })) },
    'application/xml': { schema: resolver(v.object({ taxRate: TaxDataTaxRateInterfaceSchema })) },
  },
}
export const TaxTaxRuleRepositoryV1SavePostTaxtaxrulerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(v.object({ rule: TaxDataTaxRuleInterfaceSchema })) },
    'application/xml': { schema: resolver(v.object({ rule: TaxDataTaxRuleInterfaceSchema })) },
  },
}
export const TemandoShippingCollectionPointCartCollectionPointManagementV1SaveSearchRequestPutTemandoshippingcollectionpointcartcollectionpointmanagementv1savesearchrequestputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ countryId: v.string(), postcode: v.string() })),
      },
      'application/xml': {
        schema: resolver(v.object({ countryId: v.string(), postcode: v.string() })),
      },
    },
  }
export const TemandoShippingCollectionPointCartCollectionPointManagementV1SelectCollectionPointPostTemandoshippingcollectionpointcartcollectionpointmanagementv1selectcollectionpointpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(v.object({ entityId: v.pipe(v.number(), v.integer()) })),
      },
      'application/xml': {
        schema: resolver(v.object({ entityId: v.pipe(v.number(), v.integer()) })),
      },
    },
  }
export const TemandoShippingQuoteCartCheckoutFieldManagementV1SaveCheckoutFieldsPostTemandoshippingquotecartcheckoutfieldmanagementv1savecheckoutfieldspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          v.object({ serviceSelection: v.array(FrameworkAttributeInterfaceSchema) }),
        ),
      },
      'application/xml': {
        schema: resolver(
          v.object({ serviceSelection: v.array(FrameworkAttributeInterfaceSchema) }),
        ),
      },
    },
  }
export const TemandoShippingQuoteCartDeliveryOptionManagementV1SavePostTemandoshippingquotecartdeliveryoptionmanagementv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: resolver(v.object({ selectedOption: v.string() })) },
      'application/xml': { schema: resolver(v.object({ selectedOption: v.string() })) },
    },
  }
