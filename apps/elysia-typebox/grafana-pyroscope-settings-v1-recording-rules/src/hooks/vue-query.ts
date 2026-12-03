import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getSettingsV1RecordingRulesServiceKey() {
  return ['settings.v1.RecordingRulesService'] as const
}

export function getPostSettingsV1RecordingRulesServiceDeleteRecordingRuleMutationKey() {
  return [
    'settings.v1.RecordingRulesService',
    '/settings.v1.RecordingRulesService/DeleteRecordingRule',
    'POST',
  ] as const
}

export function getPostSettingsV1RecordingRulesServiceDeleteRecordingRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsV1RecordingRulesServiceDeleteRecordingRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'settings.v1.RecordingRulesService'
      ].DeleteRecordingRule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsV1RecordingRulesServiceDeleteRecordingRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
      >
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
              ReturnType<
                (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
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
  const mutationDefaults = getPostSettingsV1RecordingRulesServiceDeleteRecordingRuleMutationOptions<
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

export function getPostSettingsV1RecordingRulesServiceGetRecordingRuleMutationKey() {
  return [
    'settings.v1.RecordingRulesService',
    '/settings.v1.RecordingRulesService/GetRecordingRule',
    'POST',
  ] as const
}

export function getPostSettingsV1RecordingRulesServiceGetRecordingRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsV1RecordingRulesServiceGetRecordingRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'settings.v1.RecordingRulesService'
      ].GetRecordingRule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsV1RecordingRulesServiceGetRecordingRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']>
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
              ReturnType<
                (typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']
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
  const mutationDefaults = getPostSettingsV1RecordingRulesServiceGetRecordingRuleMutationOptions<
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

export function getPostSettingsV1RecordingRulesServiceListRecordingRulesMutationKey() {
  return [
    'settings.v1.RecordingRulesService',
    '/settings.v1.RecordingRulesService/ListRecordingRules',
    'POST',
  ] as const
}

export function getPostSettingsV1RecordingRulesServiceListRecordingRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsV1RecordingRulesServiceListRecordingRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'settings.v1.RecordingRulesService'
      ].ListRecordingRules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsV1RecordingRulesServiceListRecordingRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']>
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
              ReturnType<
                (typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']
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
  const mutationDefaults = getPostSettingsV1RecordingRulesServiceListRecordingRulesMutationOptions<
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

export function getPostSettingsV1RecordingRulesServiceUpsertRecordingRuleMutationKey() {
  return [
    'settings.v1.RecordingRulesService',
    '/settings.v1.RecordingRulesService/UpsertRecordingRule',
    'POST',
  ] as const
}

export function getPostSettingsV1RecordingRulesServiceUpsertRecordingRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsV1RecordingRulesServiceUpsertRecordingRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'settings.v1.RecordingRulesService'
      ].UpsertRecordingRule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsV1RecordingRulesServiceUpsertRecordingRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
      >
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
              ReturnType<
                (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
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
  const mutationDefaults = getPostSettingsV1RecordingRulesServiceUpsertRecordingRuleMutationOptions<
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
