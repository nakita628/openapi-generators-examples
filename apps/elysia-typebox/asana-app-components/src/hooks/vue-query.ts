import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getActionMetadataUrlPathPlaceholderKey() {
  return ['action.metadata_url_path_placeholder'] as const
}

export function getActionOnChangeCallbackPathPlaceholderKey() {
  return ['action.on_change_callback_path_placeholder'] as const
}

export function getActionOnSubmitCallbackPathPlaceholderKey() {
  return ['action.on_submit_callback_path_placeholder'] as const
}

export function getFormMetadataUrlPathPlaceholderKey() {
  return ['form_metadata_url_path_placeholder'] as const
}

export function getModalFormTypeaheadUrlPathPlaceholderKey() {
  return ['modal_form_typeahead_url_path_placeholder'] as const
}

export function getOnChangeCallbackPathPlaceholderKey() {
  return ['on_change_callback_path_placeholder'] as const
}

export function getOnSubmitCallbackPathPlaceholderKey() {
  return ['on_submit_callback_path_placeholder'] as const
}

export function getResourceAttachUrlPathPlaceholderKey() {
  return ['resource_attach_url_path_placeholder'] as const
}

export function getResourceTypeaheadUrlPathPlaceholderKey() {
  return ['resource_typeahead_url_path_placeholder'] as const
}

export function getRuleActionTypeaheadUrlPathPlaceholderKey() {
  return ['rule_action_typeahead_url_path_placeholder'] as const
}

export function getRunActionUrlPathPlaceholderKey() {
  return ['run_action_url_path_placeholder'] as const
}

export function getWidgetMetadataUrlPathPlaceholderKey() {
  return ['widget_metadata_url_path_placeholder'] as const
}

export function getWidgetMetadataUrlPathPlaceholderQueryKey() {
  return ['widget_metadata_url_path_placeholder', '/widget_metadata_url_path_placeholder'] as const
}

export function getWidgetMetadataUrlPathPlaceholderQueryOptions(
  options?: Parameters<typeof client.widget_metadata_url_path_placeholder.get>[0],
) {
  return {
    queryKey: getWidgetMetadataUrlPathPlaceholderQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.widget_metadata_url_path_placeholder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWidgetMetadataUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWidgetMetadataUrlPathPlaceholderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.widget_metadata_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWidgetMetadataUrlPathPlaceholderQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.widget_metadata_url_path_placeholder.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostResourceAttachUrlPathPlaceholderMutationKey() {
  return [
    'resource_attach_url_path_placeholder',
    '/resource_attach_url_path_placeholder',
    'POST',
  ] as const
}

export function getPostResourceAttachUrlPathPlaceholderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resource_attach_url_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.resource_attach_url_path_placeholder.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.resource_attach_url_path_placeholder.post>[0]
      options?: Parameters<typeof client.resource_attach_url_path_placeholder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourceAttachUrlPathPlaceholderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resource_attach_url_path_placeholder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResourceAttachUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resource_attach_url_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.resource_attach_url_path_placeholder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.resource_attach_url_path_placeholder.post>[0]
            options?: Parameters<typeof client.resource_attach_url_path_placeholder.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResourceAttachUrlPathPlaceholderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResourceTypeaheadUrlPathPlaceholderQueryKey() {
  return [
    'resource_typeahead_url_path_placeholder',
    '/resource_typeahead_url_path_placeholder',
  ] as const
}

export function getResourceTypeaheadUrlPathPlaceholderQueryOptions(
  options?: Parameters<typeof client.resource_typeahead_url_path_placeholder.get>[0],
) {
  return {
    queryKey: getResourceTypeaheadUrlPathPlaceholderQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resource_typeahead_url_path_placeholder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useResourceTypeaheadUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourceTypeaheadUrlPathPlaceholderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resource_typeahead_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getResourceTypeaheadUrlPathPlaceholderQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resource_typeahead_url_path_placeholder.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormMetadataUrlPathPlaceholderQueryKey() {
  return ['form_metadata_url_path_placeholder', '/form_metadata_url_path_placeholder'] as const
}

export function getFormMetadataUrlPathPlaceholderQueryOptions(
  options?: Parameters<typeof client.form_metadata_url_path_placeholder.get>[0],
) {
  return {
    queryKey: getFormMetadataUrlPathPlaceholderQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.form_metadata_url_path_placeholder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormMetadataUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormMetadataUrlPathPlaceholderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.form_metadata_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFormMetadataUrlPathPlaceholderQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.form_metadata_url_path_placeholder.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getModalFormTypeaheadUrlPathPlaceholderQueryKey() {
  return [
    'modal_form_typeahead_url_path_placeholder',
    '/modal_form_typeahead_url_path_placeholder',
  ] as const
}

export function getModalFormTypeaheadUrlPathPlaceholderQueryOptions(
  options?: Parameters<typeof client.modal_form_typeahead_url_path_placeholder.get>[0],
) {
  return {
    queryKey: getModalFormTypeaheadUrlPathPlaceholderQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.modal_form_typeahead_url_path_placeholder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useModalFormTypeaheadUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getModalFormTypeaheadUrlPathPlaceholderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.modal_form_typeahead_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getModalFormTypeaheadUrlPathPlaceholderQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.modal_form_typeahead_url_path_placeholder.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRuleActionTypeaheadUrlPathPlaceholderQueryKey() {
  return [
    'rule_action_typeahead_url_path_placeholder',
    '/rule_action_typeahead_url_path_placeholder',
  ] as const
}

export function getRuleActionTypeaheadUrlPathPlaceholderQueryOptions(
  options?: Parameters<typeof client.rule_action_typeahead_url_path_placeholder.get>[0],
) {
  return {
    queryKey: getRuleActionTypeaheadUrlPathPlaceholderQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rule_action_typeahead_url_path_placeholder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRuleActionTypeaheadUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRuleActionTypeaheadUrlPathPlaceholderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rule_action_typeahead_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRuleActionTypeaheadUrlPathPlaceholderQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rule_action_typeahead_url_path_placeholder.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOnChangeCallbackPathPlaceholderMutationKey() {
  return [
    'on_change_callback_path_placeholder',
    '/on_change_callback_path_placeholder',
    'POST',
  ] as const
}

export function getPostOnChangeCallbackPathPlaceholderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.on_change_callback_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.on_change_callback_path_placeholder.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.on_change_callback_path_placeholder.post>[0]
      options?: Parameters<typeof client.on_change_callback_path_placeholder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOnChangeCallbackPathPlaceholderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.on_change_callback_path_placeholder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOnChangeCallbackPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.on_change_callback_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.on_change_callback_path_placeholder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.on_change_callback_path_placeholder.post>[0]
            options?: Parameters<typeof client.on_change_callback_path_placeholder.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOnChangeCallbackPathPlaceholderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOnSubmitCallbackPathPlaceholderMutationKey() {
  return [
    'on_submit_callback_path_placeholder',
    '/on_submit_callback_path_placeholder',
    'POST',
  ] as const
}

export function getPostOnSubmitCallbackPathPlaceholderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.on_submit_callback_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.on_submit_callback_path_placeholder.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.on_submit_callback_path_placeholder.post>[0]
      options?: Parameters<typeof client.on_submit_callback_path_placeholder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOnSubmitCallbackPathPlaceholderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.on_submit_callback_path_placeholder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOnSubmitCallbackPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.on_submit_callback_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.on_submit_callback_path_placeholder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.on_submit_callback_path_placeholder.post>[0]
            options?: Parameters<typeof client.on_submit_callback_path_placeholder.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOnSubmitCallbackPathPlaceholderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRunActionUrlPathPlaceholderMutationKey() {
  return ['run_action_url_path_placeholder', '/run_action_url_path_placeholder', 'POST'] as const
}

export function getPostRunActionUrlPathPlaceholderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.run_action_url_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.run_action_url_path_placeholder.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.run_action_url_path_placeholder.post>[0]
      options?: Parameters<typeof client.run_action_url_path_placeholder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRunActionUrlPathPlaceholderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.run_action_url_path_placeholder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRunActionUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.run_action_url_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.run_action_url_path_placeholder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.run_action_url_path_placeholder.post>[0]
            options?: Parameters<typeof client.run_action_url_path_placeholder.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRunActionUrlPathPlaceholderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionMetadataUrlPathPlaceholderQueryKey() {
  return ['action.metadata_url_path_placeholder', '/action.metadata_url_path_placeholder'] as const
}

export function getActionMetadataUrlPathPlaceholderQueryOptions(
  options?: Parameters<(typeof client)['action.metadata_url_path_placeholder']['get']>[0],
) {
  return {
    queryKey: getActionMetadataUrlPathPlaceholderQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['action.metadata_url_path_placeholder'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionMetadataUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionMetadataUrlPathPlaceholderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['action.metadata_url_path_placeholder']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionMetadataUrlPathPlaceholderQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['action.metadata_url_path_placeholder'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostActionOnChangeCallbackPathPlaceholderMutationKey() {
  return [
    'action.on_change_callback_path_placeholder',
    '/action.on_change_callback_path_placeholder',
    'POST',
  ] as const
}

export function getPostActionOnChangeCallbackPathPlaceholderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['action.on_change_callback_path_placeholder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['action.on_change_callback_path_placeholder']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['action.on_change_callback_path_placeholder']['post']>[0]
      options?: Parameters<(typeof client)['action.on_change_callback_path_placeholder']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionOnChangeCallbackPathPlaceholderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['action.on_change_callback_path_placeholder'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionOnChangeCallbackPathPlaceholder<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['action.on_change_callback_path_placeholder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['action.on_change_callback_path_placeholder']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['action.on_change_callback_path_placeholder']['post']
            >[0]
            options?: Parameters<
              (typeof client)['action.on_change_callback_path_placeholder']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionOnChangeCallbackPathPlaceholderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostActionOnSubmitCallbackPathPlaceholderMutationKey() {
  return [
    'action.on_submit_callback_path_placeholder',
    '/action.on_submit_callback_path_placeholder',
    'POST',
  ] as const
}

export function getPostActionOnSubmitCallbackPathPlaceholderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['action.on_submit_callback_path_placeholder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['action.on_submit_callback_path_placeholder']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['action.on_submit_callback_path_placeholder']['post']>[0]
      options?: Parameters<(typeof client)['action.on_submit_callback_path_placeholder']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionOnSubmitCallbackPathPlaceholderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['action.on_submit_callback_path_placeholder'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionOnSubmitCallbackPathPlaceholder<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['action.on_submit_callback_path_placeholder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['action.on_submit_callback_path_placeholder']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['action.on_submit_callback_path_placeholder']['post']
            >[0]
            options?: Parameters<
              (typeof client)['action.on_submit_callback_path_placeholder']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionOnSubmitCallbackPathPlaceholderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
