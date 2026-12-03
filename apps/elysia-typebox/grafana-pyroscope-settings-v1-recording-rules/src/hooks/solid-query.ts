import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostSettingsV1RecordingRulesServiceDeleteRecordingRule<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostSettingsV1RecordingRulesServiceDeleteRecordingRuleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsV1RecordingRulesServiceGetRecordingRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsV1RecordingRulesServiceGetRecordingRuleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsV1RecordingRulesServiceListRecordingRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostSettingsV1RecordingRulesServiceListRecordingRulesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsV1RecordingRulesServiceUpsertRecordingRule<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostSettingsV1RecordingRulesServiceUpsertRecordingRuleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
