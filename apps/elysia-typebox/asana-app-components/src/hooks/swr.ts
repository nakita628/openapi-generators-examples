import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetWidgetMetadataUrlPathPlaceholderKey() {
  return ['widget_metadata_url_path_placeholder', '/widget_metadata_url_path_placeholder'] as const
}

export function useGetWidgetMetadataUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.widget_metadata_url_path_placeholder.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWidgetMetadataUrlPathPlaceholderKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.widget_metadata_url_path_placeholder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWidgetMetadataUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.widget_metadata_url_path_placeholder.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWidgetMetadataUrlPathPlaceholderKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.widget_metadata_url_path_placeholder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostResourceAttachUrlPathPlaceholderKey() {
  return [
    'resource_attach_url_path_placeholder',
    '/resource_attach_url_path_placeholder',
    'POST',
  ] as const
}

export function usePostResourceAttachUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resource_attach_url_path_placeholder.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.resource_attach_url_path_placeholder.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.resource_attach_url_path_placeholder.post>[0]
      options?: Parameters<typeof client.resource_attach_url_path_placeholder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResourceAttachUrlPathPlaceholderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.resource_attach_url_path_placeholder.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.resource_attach_url_path_placeholder.post>[0]
        options?: Parameters<typeof client.resource_attach_url_path_placeholder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.resource_attach_url_path_placeholder.post>[0]
            options?: Parameters<typeof client.resource_attach_url_path_placeholder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.resource_attach_url_path_placeholder.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetResourceTypeaheadUrlPathPlaceholderKey() {
  return [
    'resource_typeahead_url_path_placeholder',
    '/resource_typeahead_url_path_placeholder',
  ] as const
}

export function useGetResourceTypeaheadUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.resource_typeahead_url_path_placeholder.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourceTypeaheadUrlPathPlaceholderKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.resource_typeahead_url_path_placeholder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourceTypeaheadUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.resource_typeahead_url_path_placeholder.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourceTypeaheadUrlPathPlaceholderKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.resource_typeahead_url_path_placeholder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormMetadataUrlPathPlaceholderKey() {
  return ['form_metadata_url_path_placeholder', '/form_metadata_url_path_placeholder'] as const
}

export function useGetFormMetadataUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.form_metadata_url_path_placeholder.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormMetadataUrlPathPlaceholderKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.form_metadata_url_path_placeholder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormMetadataUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.form_metadata_url_path_placeholder.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormMetadataUrlPathPlaceholderKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.form_metadata_url_path_placeholder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetModalFormTypeaheadUrlPathPlaceholderKey() {
  return [
    'modal_form_typeahead_url_path_placeholder',
    '/modal_form_typeahead_url_path_placeholder',
  ] as const
}

export function useGetModalFormTypeaheadUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.modal_form_typeahead_url_path_placeholder.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetModalFormTypeaheadUrlPathPlaceholderKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.modal_form_typeahead_url_path_placeholder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetModalFormTypeaheadUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.modal_form_typeahead_url_path_placeholder.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetModalFormTypeaheadUrlPathPlaceholderKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.modal_form_typeahead_url_path_placeholder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRuleActionTypeaheadUrlPathPlaceholderKey() {
  return [
    'rule_action_typeahead_url_path_placeholder',
    '/rule_action_typeahead_url_path_placeholder',
  ] as const
}

export function useGetRuleActionTypeaheadUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rule_action_typeahead_url_path_placeholder.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRuleActionTypeaheadUrlPathPlaceholderKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.rule_action_typeahead_url_path_placeholder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRuleActionTypeaheadUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rule_action_typeahead_url_path_placeholder.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRuleActionTypeaheadUrlPathPlaceholderKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.rule_action_typeahead_url_path_placeholder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOnChangeCallbackPathPlaceholderKey() {
  return [
    'on_change_callback_path_placeholder',
    '/on_change_callback_path_placeholder',
    'POST',
  ] as const
}

export function usePostOnChangeCallbackPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.on_change_callback_path_placeholder.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.on_change_callback_path_placeholder.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.on_change_callback_path_placeholder.post>[0]
      options?: Parameters<typeof client.on_change_callback_path_placeholder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOnChangeCallbackPathPlaceholderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.on_change_callback_path_placeholder.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.on_change_callback_path_placeholder.post>[0]
        options?: Parameters<typeof client.on_change_callback_path_placeholder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.on_change_callback_path_placeholder.post>[0]
            options?: Parameters<typeof client.on_change_callback_path_placeholder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.on_change_callback_path_placeholder.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOnSubmitCallbackPathPlaceholderKey() {
  return [
    'on_submit_callback_path_placeholder',
    '/on_submit_callback_path_placeholder',
    'POST',
  ] as const
}

export function usePostOnSubmitCallbackPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.on_submit_callback_path_placeholder.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.on_submit_callback_path_placeholder.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.on_submit_callback_path_placeholder.post>[0]
      options?: Parameters<typeof client.on_submit_callback_path_placeholder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOnSubmitCallbackPathPlaceholderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.on_submit_callback_path_placeholder.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.on_submit_callback_path_placeholder.post>[0]
        options?: Parameters<typeof client.on_submit_callback_path_placeholder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.on_submit_callback_path_placeholder.post>[0]
            options?: Parameters<typeof client.on_submit_callback_path_placeholder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.on_submit_callback_path_placeholder.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRunActionUrlPathPlaceholderKey() {
  return ['run_action_url_path_placeholder', '/run_action_url_path_placeholder', 'POST'] as const
}

export function usePostRunActionUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.run_action_url_path_placeholder.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.run_action_url_path_placeholder.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.run_action_url_path_placeholder.post>[0]
      options?: Parameters<typeof client.run_action_url_path_placeholder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRunActionUrlPathPlaceholderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.run_action_url_path_placeholder.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.run_action_url_path_placeholder.post>[0]
        options?: Parameters<typeof client.run_action_url_path_placeholder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.run_action_url_path_placeholder.post>[0]
            options?: Parameters<typeof client.run_action_url_path_placeholder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.run_action_url_path_placeholder.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionMetadataUrlPathPlaceholderKey() {
  return ['action.metadata_url_path_placeholder', '/action.metadata_url_path_placeholder'] as const
}

export function useGetActionMetadataUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['action.metadata_url_path_placeholder']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionMetadataUrlPathPlaceholderKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['action.metadata_url_path_placeholder'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionMetadataUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['action.metadata_url_path_placeholder']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionMetadataUrlPathPlaceholderKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['action.metadata_url_path_placeholder'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionOnChangeCallbackPathPlaceholderKey() {
  return [
    'action.on_change_callback_path_placeholder',
    '/action.on_change_callback_path_placeholder',
    'POST',
  ] as const
}

export function usePostActionOnChangeCallbackPathPlaceholder<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['action.on_change_callback_path_placeholder']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['action.on_change_callback_path_placeholder']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['action.on_change_callback_path_placeholder']['post']>[0]
      options?: Parameters<(typeof client)['action.on_change_callback_path_placeholder']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionOnChangeCallbackPathPlaceholderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['action.on_change_callback_path_placeholder']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['action.on_change_callback_path_placeholder']['post']>[0]
        options?: Parameters<
          (typeof client)['action.on_change_callback_path_placeholder']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['action.on_change_callback_path_placeholder']['post']
            >[0]
            options?: Parameters<
              (typeof client)['action.on_change_callback_path_placeholder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['action.on_change_callback_path_placeholder'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostActionOnSubmitCallbackPathPlaceholderKey() {
  return [
    'action.on_submit_callback_path_placeholder',
    '/action.on_submit_callback_path_placeholder',
    'POST',
  ] as const
}

export function usePostActionOnSubmitCallbackPathPlaceholder<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['action.on_submit_callback_path_placeholder']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['action.on_submit_callback_path_placeholder']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['action.on_submit_callback_path_placeholder']['post']>[0]
      options?: Parameters<(typeof client)['action.on_submit_callback_path_placeholder']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionOnSubmitCallbackPathPlaceholderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['action.on_submit_callback_path_placeholder']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['action.on_submit_callback_path_placeholder']['post']>[0]
        options?: Parameters<
          (typeof client)['action.on_submit_callback_path_placeholder']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['action.on_submit_callback_path_placeholder']['post']
            >[0]
            options?: Parameters<
              (typeof client)['action.on_submit_callback_path_placeholder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['action.on_submit_callback_path_placeholder'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
